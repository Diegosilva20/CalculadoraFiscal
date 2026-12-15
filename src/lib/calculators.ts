// Motor Oficial de Cálculos Trabalhistas, Tributários e Financeiros — CalculaFiscal 2026
// Todos os parâmetros e tabelas vêm da Fonte Única da Verdade: src/config/parametros-fiscais.json
import parametrosFiscais from "@/config/parametros-fiscais.json";

export type AnexoSimples = "I" | "II" | "III" | "IV" | "V";

export interface FaixaSimples {
  limiteSuperior: number;
  aliquotaNominal: number; // ex: 0.06 para 6%
  parcelaDeduzir: number;
}

export const PARAMETROS_FISCAIS = parametrosFiscais;
export const PARAMETROS_2027 = parametrosFiscais.projecao2027;

export const TABELAS_SIMPLES_2026: Record<AnexoSimples, FaixaSimples[]> =
  parametrosFiscais.pj.anexosSimplesNacional as Record<
    AnexoSimples,
    FaixaSimples[]
  >;

export const SALARIO_MINIMO_2026 = parametrosFiscais.trabalhista.salarioMinimo;
export const TETO_INSS_2026 = parametrosFiscais.trabalhista.tetoINSS;
export const DEDUCAO_DEPENDENTE_IR_2026 =
  parametrosFiscais.irpf.deducaoPorDependente;
export const DESCONTO_SIMPLIFICADO_IR_2026 =
  parametrosFiscais.irpf.descontoSimplificadoMensal;
export const TETO_ANUAL_MEI_2026 = parametrosFiscais.pj.tetoAnualMEI;
export const DAS_MEI_SERVICOS_2026 = Number(
  (
    SALARIO_MINIMO_2026 * parametrosFiscais.pj.mei.aliquotaINSS +
    parametrosFiscais.pj.mei.issFixoMensal
  ).toFixed(2)
);

export function formatBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}

export function formatPercent(value: number, decimals = 2): string {
  return `${(value * 100).toFixed(decimals).replace(".", ",")}%`;
}

/**
 * Cálculo progressivo do INSS lendo diretamente as faixas de parametros-fiscais.json
 */
export function calculateINSS2026(salarioBruto: number): {
  valor: number;
  aliquotaEfetiva: number;
  faixas: { faixa: string; valor: number }[];
} {
  if (!Number.isFinite(salarioBruto) || salarioBruto <= 0) {
    return { valor: 0, aliquotaEfetiva: 0, faixas: [] };
  }

  const faixasConfig = parametrosFiscais.trabalhista.faixasINSS;
  let total = 0;
  let limiteAnterior = 0;
  const faixas: { faixa: string; valor: number }[] = [];

  for (const f of faixasConfig) {
    if (salarioBruto > limiteAnterior) {
      const baseFaixa = Math.min(salarioBruto, f.ate) - limiteAnterior;
      const valorFaixa = baseFaixa * f.aliquota;
      total += valorFaixa;
      faixas.push({
        faixa: `Até ${formatBRL(f.ate)} (${formatPercent(f.aliquota, 1)})`,
        valor: Number(valorFaixa.toFixed(2)),
      });
    }
    limiteAnterior = f.ate;
  }

  return {
    valor: Number(total.toFixed(2)),
    aliquotaEfetiva: salarioBruto > 0 ? total / salarioBruto : 0,
    faixas,
  };
}

/**
 * Cálculo do IRPF 2026 conforme Lei nº 15.270/2025 e tabela progressiva da Receita Federal.
 * Aplica isenção efetiva até R$ 5.000,00 e redutor decrescente oficial (978,62 - 0,133145 * bruto) até R$ 7.350,00.
 */
export function calculateIRPF2026(
  salarioBruto: number,
  inss: number,
  dependentes = 0,
  outrasDeducoes = 0
): {
  valor: number;
  baseCalculo: number;
  aliquotaEfetiva: number;
  metodoDeducao: "simplificado" | "legal";
  isentoNovaRegra5k: boolean;
  economiaRedutorLei15270: number;
} {
  const {
    limiteIsencaoEfetivaMensal,
    limiteTransicaoRedutorMensal,
    redutorLei15270,
    faixasBaseCalculo,
  } = parametrosFiscais.irpf;

  if (!Number.isFinite(salarioBruto) || salarioBruto <= 0) {
    return {
      valor: 0,
      baseCalculo: 0,
      aliquotaEfetiva: 0,
      metodoDeducao: "simplificado",
      isentoNovaRegra5k: true,
      economiaRedutorLei15270: 0,
    };
  }

  const deducaoLegal =
    inss + Math.max(0, dependentes) * DEDUCAO_DEPENDENTE_IR_2026 + Math.max(0, outrasDeducoes);
  const usarSimplificado = DESCONTO_SIMPLIFICADO_IR_2026 > deducaoLegal;
  const deducaoEscolhida = usarSimplificado
    ? DESCONTO_SIMPLIFICADO_IR_2026
    : deducaoLegal;

  const base = Math.max(0, salarioBruto - deducaoEscolhida);

  const faixaEncontrada =
    faixasBaseCalculo.find((f) => base <= f.ate) ||
    faixasBaseCalculo[faixasBaseCalculo.length - 1];

  const impostoTabelaTradicional = Math.max(
    0,
    base * faixaEncontrada.aliquota - faixaEncontrada.deducao
  );

  if (salarioBruto <= limiteIsencaoEfetivaMensal) {
    return {
      valor: 0,
      baseCalculo: Number(base.toFixed(2)),
      aliquotaEfetiva: 0,
      metodoDeducao: usarSimplificado ? "simplificado" : "legal",
      isentoNovaRegra5k: true,
      economiaRedutorLei15270: Number(impostoTabelaTradicional.toFixed(2)),
    };
  }

  let impostoTabela = impostoTabelaTradicional;

  // Redutor oficial da Lei nº 15.270/2025 para rendimentos entre R$ 5.000,01 e R$ 7.350,00
  if (
    salarioBruto > limiteIsencaoEfetivaMensal &&
    salarioBruto < limiteTransicaoRedutorMensal
  ) {
    const descontoRedutor = Math.max(
      0,
      redutorLei15270.constanteTransicao -
        redutorLei15270.fatorTransicao * salarioBruto
    );
    impostoTabela = Math.max(0, impostoTabela - descontoRedutor);
  }

  const economiaRedutor = Math.max(0, impostoTabelaTradicional - impostoTabela);

  return {
    valor: Number(impostoTabela.toFixed(2)),
    baseCalculo: Number(base.toFixed(2)),
    aliquotaEfetiva: salarioBruto > 0 ? impostoTabela / salarioBruto : 0,
    metodoDeducao: usarSimplificado ? "simplificado" : "legal",
    isentoNovaRegra5k: false,
    economiaRedutorLei15270: Number(economiaRedutor.toFixed(2)),
  };
}

export interface SalarioLiquidoResult {
  salarioBruto: number;
  inss: number;
  irpf: number;
  valeTransporteDesconto: number;
  outrosDescontos: number;
  salarioLiquidoMensal: number;
  fgtsMensal: number;
  provisao13LiquidoMensal: number;
  provisaoFeriasLiquidoMensal: number;
  beneficiosLiquidos: number;
  pacoteTotalMensalReal: number;
  metodoIR: "simplificado" | "legal";
  isentoNovaRegra5k: boolean;
  economiaRedutorLei15270: number;
}

export function calculateSalarioLiquidoCLT(params: {
  salarioBruto: number;
  dependentes?: number;
  beneficiosMensais?: number;
  outrosDescontos?: number;
  descontarVT?: boolean;
}): SalarioLiquidoResult {
  const {
    salarioBruto,
    dependentes = 0,
    beneficiosMensais = 0,
    outrosDescontos = 0,
    descontarVT = false,
  } = params;

  const bruto = Math.max(0, Number.isFinite(salarioBruto) ? salarioBruto : 0);
  const benef = Math.max(0, Number.isFinite(beneficiosMensais) ? beneficiosMensais : 0);
  const outros = Math.max(0, Number.isFinite(outrosDescontos) ? outrosDescontos : 0);

  const inssRes = calculateINSS2026(bruto);
  const irpfRes = calculateIRPF2026(bruto, inssRes.valor, dependentes, 0);

  const vt = descontarVT ? bruto * 0.06 : 0;
  const liquido = Math.max(0, bruto - inssRes.valor - irpfRes.valor - vt - outros);

  const fgtsMensal = bruto * parametrosFiscais.trabalhista.aliquotaFGTS;
  const provisao13LiquidoMensal = liquido / 12;
  const tercoFeriasBrutoAnual = bruto / 3;
  const provisaoFeriasLiquidoMensal = (tercoFeriasBrutoAnual * 0.85) / 12;

  const pacoteTotalMensalReal =
    liquido +
    fgtsMensal +
    provisao13LiquidoMensal +
    provisaoFeriasLiquidoMensal +
    benef;

  return {
    salarioBruto: bruto,
    inss: inssRes.valor,
    irpf: irpfRes.valor,
    valeTransporteDesconto: Number(vt.toFixed(2)),
    outrosDescontos: outros,
    salarioLiquidoMensal: Number(liquido.toFixed(2)),
    fgtsMensal: Number(fgtsMensal.toFixed(2)),
    provisao13LiquidoMensal: Number(provisao13LiquidoMensal.toFixed(2)),
    provisaoFeriasLiquidoMensal: Number(provisaoFeriasLiquidoMensal.toFixed(2)),
    beneficiosLiquidos: benef,
    pacoteTotalMensalReal: Number(pacoteTotalMensalReal.toFixed(2)),
    metodoIR: irpfRes.metodoDeducao,
    isentoNovaRegra5k: irpfRes.isentoNovaRegra5k,
    economiaRedutorLei15270: irpfRes.economiaRedutorLei15270,
  };
}

export interface SimplesNacionalResult {
  faturamentoMensal: number;
  rbt12: number;
  anexoOriginal: AnexoSimples;
  anexoEfetivo: AnexoSimples;
  sujeitoFatorR: boolean;
  enquadrouFatorR: boolean;
  fatorRPercentual: number;
  aliquotaNominal: number;
  aliquotaEfetivaDAS: number;
  valorDAS: number;
  proLaboreSugerido: number;
  inssProLabore: number;
  cppPatronalAnexoIV: number;
  irpfProLabore: number;
  custoContabilidade: number;
  totalImpostosECustos: number;
  lucroLiquidoIsento: number;
  cargaTributariaTotalPercentual: number;
  economiaMensalComFatorR: number;
  ultrapassouSublimiteISS: boolean;
  ultrapassouTetoSimples: boolean;
  reformaTributaria: {
    aliquotaTeste2026: number;
    valorDestaqueNota2026: number;
    aliquotaEstimadaIVADual2027: number;
    valorEstimadoIVADual: number;
    reducaoSetorialPercentual: number;
    aliquotaCBS2027Setorial: number;
  };
}

export function calculateSimplesNacional2026(params: {
  faturamentoMensal: number;
  rbt12?: number;
  anexo: AnexoSimples;
  sujeitoFatorR?: boolean;
  otimizarFatorR?: boolean;
  custoContabilidade?: number;
  reducaoSetorialIVA?: number;
  inssJaRecolhidoNoTeto?: boolean;
}): SimplesNacionalResult {
  const {
    faturamentoMensal,
    rbt12,
    anexo,
    sujeitoFatorR = anexo === "V",
    otimizarFatorR = true,
    custoContabilidade = 249,
    reducaoSetorialIVA = 0.3,
    inssJaRecolhidoNoTeto = false,
  } = params;

  const fat = Math.max(0, Number.isFinite(faturamentoMensal) ? faturamentoMensal : 0);
  const contab = Math.max(0, Number.isFinite(custoContabilidade) ? custoContabilidade : 0);
  const rbt12Informado = rbt12 !== undefined && Number.isFinite(rbt12) ? Math.max(0, rbt12) : fat * 12;
  const rbt12Efetivo = Math.max(rbt12Informado, 1);
  const fatorRMinimo = parametrosFiscais.pj.fatorRMinimoFolha;

  // Só ativa Fator R se a atividade for sujeita (ou configurada para Fator R) E otimizarFatorR estiver ligado
  const enquadrouFatorR = sujeitoFatorR && otimizarFatorR && (anexo === "V" || anexo === "III");
  const anexoEfetivo: AnexoSimples = enquadrouFatorR ? "III" : anexo;

  const proLaboreSugerido = enquadrouFatorR
    ? Math.max(SALARIO_MINIMO_2026, fat * fatorRMinimo)
    : fat > 0
    ? SALARIO_MINIMO_2026
    : 0;

  const fatorRPercentual = fat > 0 ? proLaboreSugerido / fat : 0;

  const calcAliquotaAnexo = (anx: AnexoSimples) => {
    const tabela = TABELAS_SIMPLES_2026[anx];
    const faixa =
      tabela.find((f) => rbt12Efetivo <= f.limiteSuperior) ||
      tabela[tabela.length - 1];
    const aliqEfetiva =
      (rbt12Efetivo * faixa.aliquotaNominal - faixa.parcelaDeduzir) /
      rbt12Efetivo;
    return {
      nominal: faixa.aliquotaNominal,
      efetiva: Math.max(0, aliqEfetiva),
    };
  };

  const { nominal, efetiva } = calcAliquotaAnexo(anexoEfetivo);
  const valorDAS = fat * efetiva;

  const aliqInssProLabore = parametrosFiscais.pj.aliquotaINSSProLaboreSimples;
  const baseInssProLabore = inssJaRecolhidoNoTeto
    ? 0
    : Math.min(proLaboreSugerido, TETO_INSS_2026);
  const inssProLabore = baseInssProLabore * aliqInssProLabore;

  // No Anexo IV (Advocacia, Construção, Vigilância, Limpeza), a CPP de 20% não entra no DAS e é paga à parte sobre o pró-labore/folha
  const cppPatronalAnexoIV =
    anexoEfetivo === "IV" ? proLaboreSugerido * 0.2 : 0;

  const irpfProLabore = calculateIRPF2026(
    proLaboreSugerido,
    inssProLabore,
    0,
    0
  ).valor;

  const totalTributosSemContab =
    valorDAS + inssProLabore + cppPatronalAnexoIV + irpfProLabore;
  const totalImpostosECustos = totalTributosSemContab + (fat > 0 ? contab : 0);
  const lucroLiquidoIsento = Math.max(0, fat - totalImpostosECustos);

  let economiaMensalComFatorR = 0;
  if (enquadrouFatorR && fat > 0) {
    const semFatorR = calcAliquotaAnexo("V");
    const dasAnexoV = fat * semFatorR.efetiva;
    const inssMinimo = SALARIO_MINIMO_2026 * aliqInssProLabore;
    const custoSemFatorR = dasAnexoV + inssMinimo;
    const custoComFatorR = valorDAS + inssProLabore + irpfProLabore;
    economiaMensalComFatorR = Math.max(0, custoSemFatorR - custoComFatorR);
  }

  const {
    aliquotaTesteCBS2026,
    aliquotaTesteIBS2026,
    aliquotaPadraoEstimadaIVADual,
  } = parametrosFiscais.pj.reformaTributaria;

  const aliquotaTesteTotal = aliquotaTesteCBS2026 + aliquotaTesteIBS2026;
  const aliquotaEstimadaIVADual2027 =
    aliquotaPadraoEstimadaIVADual * (1 - reducaoSetorialIVA);

  return {
    faturamentoMensal: fat,
    rbt12: rbt12Efetivo,
    anexoOriginal: anexo,
    anexoEfetivo,
    sujeitoFatorR,
    enquadrouFatorR,
    fatorRPercentual,
    aliquotaNominal: nominal,
    aliquotaEfetivaDAS: efetiva,
    valorDAS: Number(valorDAS.toFixed(2)),
    proLaboreSugerido: Number(proLaboreSugerido.toFixed(2)),
    inssProLabore: Number(inssProLabore.toFixed(2)),
    cppPatronalAnexoIV: Number(cppPatronalAnexoIV.toFixed(2)),
    irpfProLabore: Number(irpfProLabore.toFixed(2)),
    custoContabilidade: fat > 0 ? contab : 0,
    totalImpostosECustos: Number(totalImpostosECustos.toFixed(2)),
    lucroLiquidoIsento: Number(lucroLiquidoIsento.toFixed(2)),
    cargaTributariaTotalPercentual: fat > 0 ? totalTributosSemContab / fat : 0,
    economiaMensalComFatorR: Number(economiaMensalComFatorR.toFixed(2)),
    ultrapassouSublimiteISS: rbt12Informado > 3600000,
    ultrapassouTetoSimples: rbt12Informado > 4800000,
    reformaTributaria: {
      aliquotaTeste2026: aliquotaTesteTotal,
      valorDestaqueNota2026: Number((fat * aliquotaTesteTotal).toFixed(2)),
      aliquotaEstimadaIVADual2027,
      valorEstimadoIVADual: Number((fat * aliquotaEstimadaIVADual2027).toFixed(2)),
      reducaoSetorialPercentual: reducaoSetorialIVA,
      aliquotaCBS2027Setorial: Number(
        (PARAMETROS_2027.aliquotaEfetivaCBS * (1 - reducaoSetorialIVA)).toFixed(4)
      ),
    },
  };
}

export interface LucroPresumidoResult {
  faturamentoMensal: number;
  isComercio: boolean;
  aliquotaISS: number;
  proLaboreBase: number;
  irpj: number;
  csll: number;
  pisCofins: number;
  iss: number;
  inssProLabore: number;
  cppPatronal: number;
  irpfProLabore: number;
  custoContabilidade: number;
  totalTributos: number;
  cargaTributariaPercentual: number;
  lucroLiquidoEstimado: number;
}

/**
 * Simulador de Lucro Presumido (serviços 32% / comércio 8% IRPJ e 12% CSLL) para comparação direta com o Simples Nacional.
 */
export function calculateLucroPresumidoServicos(params: {
  faturamentoMensal: number;
  aliquotaISS?: number;
  isComercio?: boolean;
  proLabore?: number;
  inssJaRecolhidoNoTeto?: boolean;
  custoContabilidade?: number;
}): LucroPresumidoResult {
  const {
    faturamentoMensal,
    aliquotaISS = 0.03,
    isComercio = false,
    proLabore,
    inssJaRecolhidoNoTeto = false,
    custoContabilidade = 350,
  } = params;

  const fat = Math.max(0, Number.isFinite(faturamentoMensal) ? faturamentoMensal : 0);
  const contab = Math.max(0, Number.isFinite(custoContabilidade) ? custoContabilidade : 0);
  const issRate = isComercio ? 0 : Math.max(0.02, Math.min(0.05, Number.isFinite(aliquotaISS) ? aliquotaISS : 0.03));
  const proLaboreBase =
    fat > 0
      ? Math.max(
          0,
          proLabore !== undefined && Number.isFinite(proLabore)
            ? proLabore
            : SALARIO_MINIMO_2026
        )
      : 0;

  const presuncaoIRPJ = isComercio ? 0.08 : 0.32;
  const presuncaoCSLL = isComercio ? 0.12 : 0.32;

  const basePresumidaIRPJ = fat * presuncaoIRPJ;
  const irpj =
    basePresumidaIRPJ * 0.15 + Math.max(0, basePresumidaIRPJ - 20000) * 0.1;
  const csll = fat * presuncaoCSLL * 0.09;
  const pis = fat * 0.0065;
  const cofins = fat * 0.03;
  const pisCofins = pis + cofins;
  const iss = isComercio ? 0 : fat * issRate;

  const inssProLabore =
    fat > 0 && !inssJaRecolhidoNoTeto
      ? Math.min(proLaboreBase, TETO_INSS_2026) * 0.11
      : 0;
  const cppPatronal = fat > 0 ? proLaboreBase * 0.2 : 0;
  const irpfProLabore =
    fat > 0 ? calculateIRPF2026(proLaboreBase, inssProLabore, 0, 0).valor : 0;

  const totalTributos =
    irpj + csll + pisCofins + iss + inssProLabore + cppPatronal + irpfProLabore;
  const cargaTributariaPercentual = fat > 0 ? totalTributos / fat : 0;
  const lucroLiquidoEstimado = Math.max(
    0,
    fat - totalTributos - (fat > 0 ? contab : 0)
  );

  return {
    faturamentoMensal: fat,
    isComercio,
    aliquotaISS: issRate,
    proLaboreBase: Number(proLaboreBase.toFixed(2)),
    irpj: Number(irpj.toFixed(2)),
    csll: Number(csll.toFixed(2)),
    pisCofins: Number(pisCofins.toFixed(2)),
    iss: Number(iss.toFixed(2)),
    inssProLabore: Number(inssProLabore.toFixed(2)),
    cppPatronal: Number(cppPatronal.toFixed(2)),
    irpfProLabore: Number(irpfProLabore.toFixed(2)),
    custoContabilidade: fat > 0 ? contab : 0,
    totalTributos: Number(totalTributos.toFixed(2)),
    cargaTributariaPercentual,
    lucroLiquidoEstimado: Number(lucroLiquidoEstimado.toFixed(2)),
  };
}

export interface CLTvsPJComparisonResult {
  clt: SalarioLiquidoResult;
  pj: SimplesNacionalResult;
  diferencaNoBolsoMensal: number;
  diferencaRealPatrimonial: number;
  faturamentoPJEquivalente: number;
  multiplicadorIdeal: number;
  veredito: "PJ_VANTAJOSO" | "CLT_VANTAJOSO" | "EMPATE_TECNICO";
}

export function calculateCLTvsPJ(params: {
  salarioBrutoCLT: number;
  faturamentoBrutoPJ: number;
  beneficiosCLT?: number;
  dependentes?: number;
  anexoPJ?: AnexoSimples;
  sujeitoFatorR?: boolean;
  otimizarFatorR?: boolean;
  custoContabilidade?: number;
  rbt12PJ?: number;
  inssJaRecolhidoNoTeto?: boolean;
}): CLTvsPJComparisonResult {
  const {
    salarioBrutoCLT,
    faturamentoBrutoPJ,
    beneficiosCLT = 850,
    dependentes = 0,
    anexoPJ = "III",
    sujeitoFatorR = true,
    otimizarFatorR,
    custoContabilidade = 249,
    rbt12PJ,
    inssJaRecolhidoNoTeto = false,
  } = params;

  const clt = calculateSalarioLiquidoCLT({
    salarioBruto: salarioBrutoCLT,
    beneficiosMensais: beneficiosCLT,
    dependentes,
  });

  // Se o chamador passou otimizarFatorR explicitamente, respeita; caso contrário, só aplica Fator R se sujeitoFatorR for true
  const aplicarFatorR = otimizarFatorR !== undefined ? otimizarFatorR : sujeitoFatorR;

  const pj = calculateSimplesNacional2026({
    faturamentoMensal: faturamentoBrutoPJ,
    rbt12: rbt12PJ,
    anexo: anexoPJ,
    sujeitoFatorR,
    otimizarFatorR: aplicarFatorR,
    custoContabilidade,
    inssJaRecolhidoNoTeto,
  });

  const diferencaNoBolsoMensal =
    pj.lucroLiquidoIsento - clt.salarioLiquidoMensal;
  const diferencaRealPatrimonial =
    pj.lucroLiquidoIsento - clt.pacoteTotalMensalReal;

  const taxaRetencaoLiquidaPJ = Math.max(
    0.55,
    1 - pj.cargaTributariaTotalPercentual
  );
  const faturamentoPJEquivalente =
    (clt.pacoteTotalMensalReal + custoContabilidade) / taxaRetencaoLiquidaPJ;

  const multiplicadorIdeal =
    salarioBrutoCLT > 0 ? faturamentoPJEquivalente / salarioBrutoCLT : 1.4;

  let veredito: "PJ_VANTAJOSO" | "CLT_VANTAJOSO" | "EMPATE_TECNICO" =
    "EMPATE_TECNICO";
  if (diferencaRealPatrimonial > 350) {
    veredito = "PJ_VANTAJOSO";
  } else if (diferencaRealPatrimonial < -200) {
    veredito = "CLT_VANTAJOSO";
  }

  return {
    clt,
    pj,
    diferencaNoBolsoMensal: Number(diferencaNoBolsoMensal.toFixed(2)),
    diferencaRealPatrimonial: Number(diferencaRealPatrimonial.toFixed(2)),
    faturamentoPJEquivalente: Number(faturamentoPJEquivalente.toFixed(2)),
    multiplicadorIdeal: Number(multiplicadorIdeal.toFixed(2)),
    veredito,
  };
}

export type MotivoRescisao =
  | "sem_justa_causa"
  | "pedido_demissao"
  | "acordo_comum"
  | "justa_causa";

export function calculateRescisaoCLT(params: {
  salarioBruto: number;
  mesesTrabalhados: number;
  diasTrabalhadosNoMes: number;
  motivo: MotivoRescisao;
  feriasVencidas: boolean;
  avisoPrevioIndenizado: boolean;
  dependentes?: number;
}) {
  const {
    salarioBruto,
    mesesTrabalhados,
    diasTrabalhadosNoMes,
    motivo,
    feriasVencidas,
    avisoPrevioIndenizado,
    dependentes = 0,
  } = params;

  const bruto = Math.max(0, Number.isFinite(salarioBruto) ? salarioBruto : 0);
  const meses = Math.max(1, Math.round(Number.isFinite(mesesTrabalhados) ? mesesTrabalhados : 1));
  const diasMes = Math.max(0, Math.min(30, Number.isFinite(diasTrabalhadosNoMes) ? diasTrabalhadosNoMes : 0));
  const deps = Math.max(0, Math.round(Number.isFinite(dependentes) ? dependentes : 0));

  const saldoSalario = (bruto / 30) * diasMes;
  const anosCompletos = Math.floor(meses / 12);
  // Ao completar múltiplo exato de 12 meses (ex: 12 ou 24), considera 12/12 no ciclo vigente em vez de 1/12
  const restoMeses = meses % 12;
  const mesesProporcionais = restoMeses === 0 ? 12 : restoMeses;

  const decimoTerceiroProporcional =
    motivo === "justa_causa" ? 0 : (bruto / 12) * mesesProporcionais;

  const feriasProporcionais =
    motivo === "justa_causa" ? 0 : (bruto / 12) * mesesProporcionais;
  const tercoFeriasProporcionais = feriasProporcionais / 3;

  const valorFeriasVencidas = feriasVencidas ? bruto * (4 / 3) : 0;

  const diasAviso =
    motivo === "sem_justa_causa" || motivo === "acordo_comum"
      ? Math.min(90, 30 + anosCompletos * 3)
      : 0;
  let valorAvisoPrevio = 0;
  if (avisoPrevioIndenizado) {
    if (motivo === "sem_justa_causa") {
      valorAvisoPrevio = (bruto / 30) * diasAviso;
    } else if (motivo === "acordo_comum") {
      valorAvisoPrevio = ((bruto / 30) * diasAviso) / 2;
    }
  }

  // Reflexo da projeção do aviso prévio indenizado (OJ 82 TST: cada >=15 dias projeta 1/12; no acordo, metade)
  const fatorAcordo = motivo === "acordo_comum" ? 0.5 : 1;
  const avosProjetadosAviso =
    avisoPrevioIndenizado &&
    (motivo === "sem_justa_causa" || motivo === "acordo_comum")
      ? Math.max(1, Math.floor((diasAviso + 15) / 30))
      : 0;
  const reflexo13Aviso =
    avosProjetadosAviso > 0
      ? (bruto / 12) * avosProjetadosAviso * fatorAcordo
      : 0;
  const reflexoFeriasAviso =
    avosProjetadosAviso > 0
      ? (bruto / 12) * avosProjetadosAviso * (4 / 3) * fatorAcordo
      : 0;

  const saldoFGTSEstimado =
    bruto * parametrosFiscais.trabalhista.aliquotaFGTS * meses;
  let multaFGTS = 0;
  let saqueFGTSLiberado = 0;

  if (motivo === "sem_justa_causa") {
    multaFGTS = saldoFGTSEstimado * 0.4;
    saqueFGTSLiberado = saldoFGTSEstimado + multaFGTS;
  } else if (motivo === "acordo_comum") {
    multaFGTS = saldoFGTSEstimado * 0.2;
    saqueFGTSLiberado = saldoFGTSEstimado * 0.8 + multaFGTS;
  }

  // Aviso indenizado e férias indenizadas na rescisão são isentos de INSS e IRRF; 13º + reflexo do 13º no aviso tributam separadamente (Cosit 188 / STJ Tema 1170)
  const inssSaldo = calculateINSS2026(saldoSalario).valor;
  const irpfSaldo = calculateIRPF2026(saldoSalario, inssSaldo, deps, 0).valor;
  const base13Total = decimoTerceiroProporcional + reflexo13Aviso;
  const inss13 = calculateINSS2026(base13Total).valor;
  const irpf13 = calculateIRPF2026(base13Total, inss13, deps, 0).valor;

  const totalDescontos = inssSaldo + irpfSaldo + inss13 + irpf13;

  const totalRescisaoEmConta =
    saldoSalario +
    decimoTerceiroProporcional +
    reflexo13Aviso +
    feriasProporcionais +
    tercoFeriasProporcionais +
    reflexoFeriasAviso +
    valorFeriasVencidas +
    valorAvisoPrevio -
    totalDescontos;

  return {
    diasAviso,
    avosProjetadosAviso,
    mesesProporcionais,
    saldoSalario: Number(saldoSalario.toFixed(2)),
    decimoTerceiroProporcional: Number(decimoTerceiroProporcional.toFixed(2)),
    reflexo13Aviso: Number(reflexo13Aviso.toFixed(2)),
    feriasProporcionaisComTerco: Number(
      (feriasProporcionais + tercoFeriasProporcionais).toFixed(2)
    ),
    reflexoFeriasAviso: Number(reflexoFeriasAviso.toFixed(2)),
    valorFeriasVencidas: Number(valorFeriasVencidas.toFixed(2)),
    valorAvisoPrevio: Number(valorAvisoPrevio.toFixed(2)),
    saldoFGTSEstimado: Number(saldoFGTSEstimado.toFixed(2)),
    multaFGTS: Number(multaFGTS.toFixed(2)),
    saqueFGTSLiberado: Number(saqueFGTSLiberado.toFixed(2)),
    inssDescontado: Number((inssSaldo + inss13).toFixed(2)),
    irpfDescontado: Number((irpfSaldo + irpf13).toFixed(2)),
    totalDescontos: Number(totalDescontos.toFixed(2)),
    totalRescisaoEmConta: Number(Math.max(0, totalRescisaoEmConta).toFixed(2)),
    totalGeralComFGTS: Number(
      Math.max(0, totalRescisaoEmConta + saqueFGTSLiberado).toFixed(2)
    ),
  };
}

export function calculateFeriasCLT(params: {
  salarioBruto: number;
  diasFerias: number;
  venderDezDias: boolean;
  adiantarPrimeiraParcela13: boolean;
  dependentes?: number;
}) {
  const {
    salarioBruto,
    diasFerias,
    venderDezDias,
    adiantarPrimeiraParcela13,
    dependentes = 0,
  } = params;

  const bruto = Math.max(0, Number.isFinite(salarioBruto) ? salarioBruto : 0);
  const deps = Math.max(0, Math.round(Number.isFinite(dependentes) ? dependentes : 0));
  const valorFeriasBruto = (bruto / 30) * diasFerias;
  const tercoConstitucional = valorFeriasBruto / 3;
  const baseTributavel = valorFeriasBruto + tercoConstitucional;

  const abonoPecuniario = venderDezDias ? (bruto / 30) * 10 * (4 / 3) : 0;
  const adiantamento13 = adiantarPrimeiraParcela13 ? bruto / 2 : 0;

  const inss = calculateINSS2026(baseTributavel).valor;
  const irpf = calculateIRPF2026(baseTributavel, inss, deps, 0).valor;

  const liquidoReceber =
    baseTributavel - inss - irpf + abonoPecuniario + adiantamento13;

  return {
    valorFeriasBruto: Number(valorFeriasBruto.toFixed(2)),
    tercoConstitucional: Number(tercoConstitucional.toFixed(2)),
    abonoPecuniario: Number(abonoPecuniario.toFixed(2)),
    adiantamento13: Number(adiantamento13.toFixed(2)),
    inss: Number(inss.toFixed(2)),
    irpf: Number(irpf.toFixed(2)),
    liquidoReceber: Number(liquidoReceber.toFixed(2)),
  };
}

/**
 * Calculadora do 13º Salário 2026 (1ª parcela até 30/11 sem descontos e 2ª parcela até 20/12 com INSS + IRRF exclusivo na fonte conforme Lei nº 15.270/2025).
 */
export function calculateDecimoTerceiro2026(params: {
  salarioBruto: number;
  mesesTrabalhadosNoAno: number;
  dependentes?: number;
}) {
  const bruto = Math.max(
    0,
    Number.isFinite(params.salarioBruto) ? params.salarioBruto : 0
  );
  const meses = Math.max(
    1,
    Math.min(
      12,
      Math.round(
        Number.isFinite(params.mesesTrabalhadosNoAno)
          ? params.mesesTrabalhadosNoAno
          : 12
      )
    )
  );
  const deps = Math.max(
    0,
    Math.round(
      Number.isFinite(params.dependentes ?? 0) ? params.dependentes ?? 0 : 0
    )
  );

  const valorBrutoTotal = (bruto / 12) * meses;
  const primeiraParcela30Nov = valorBrutoTotal / 2;

  const inssDetalhe = calculateINSS2026(valorBrutoTotal);
  const irpfDetalhe = calculateIRPF2026(
    valorBrutoTotal,
    inssDetalhe.valor,
    deps,
    0
  );

  const segundaParcelaLiquida20Dez = Math.max(
    0,
    valorBrutoTotal -
      primeiraParcela30Nov -
      inssDetalhe.valor -
      irpfDetalhe.valor
  );
  const totalLiquidoAnual = primeiraParcela30Nov + segundaParcelaLiquida20Dez;

  return {
    mesesTrabalhadosNoAno: meses,
    valorBrutoTotal: Number(valorBrutoTotal.toFixed(2)),
    primeiraParcela30Nov: Number(primeiraParcela30Nov.toFixed(2)),
    inssTotal: inssDetalhe.valor,
    irpfTotal: irpfDetalhe.valor,
    segundaParcelaLiquida20Dez: Number(segundaParcelaLiquida20Dez.toFixed(2)),
    totalLiquidoAnual: Number(totalLiquidoAnual.toFixed(2)),
    economiaRedutorLei15270: irpfDetalhe.economiaRedutorLei15270,
    metodoIR: irpfDetalhe.metodoDeducao,
    isentoNovaRegra5k: irpfDetalhe.isentoNovaRegra5k,
  };
}

export type RegimeEmpresaCLT =
  | "simples_geral"
  | "anexo_iv"
  | "lucro_presumido_real"
  | "mei";

export function calculateFatorR2026(params: {
  modo: "mensal" | "auditoria12m";
  faturamentoMensal: number;
  rbt12: number;
  folhaAtualMensal: number;
  folha11MesesAnteriores: number;
}) {
  const fat = Math.max(
    0,
    Number.isFinite(params.faturamentoMensal) ? params.faturamentoMensal : 0
  );
  const rbt12Input = Math.max(0, Number.isFinite(params.rbt12) ? params.rbt12 : 0);
  const folhaAtual = Math.max(
    0,
    Number.isFinite(params.folhaAtualMensal) ? params.folhaAtualMensal : 0
  );
  const fs11 = Math.max(
    0,
    Number.isFinite(params.folha11MesesAnteriores)
      ? params.folha11MesesAnteriores
      : 0
  );

  const fatorRMinimo = parametrosFiscais.pj.fatorRMinimoFolha;
  const aliqInssProLabore = parametrosFiscais.pj.aliquotaINSSProLaboreSimples;

  const rbt12Base =
    params.modo === "mensal" ? Math.max(fat * 12, 1) : Math.max(rbt12Input, 1);

  const fs12Total =
    params.modo === "mensal" ? folhaAtual * 12 : fs11 + folhaAtual;

  const fatorRAtual = fs12Total / rbt12Base;
  const atingiu28 = fatorRAtual >= fatorRMinimo;

  const folhaAnualNecessaria28 = rbt12Base * fatorRMinimo;
  const proLaboreIdealNesteMes =
    params.modo === "mensal"
      ? Math.max(SALARIO_MINIMO_2026, fat * fatorRMinimo)
      : Math.max(SALARIO_MINIMO_2026, folhaAnualNecessaria28 - fs11);

  const faltaNesteMesPara28 = Math.max(0, proLaboreIdealNesteMes - folhaAtual);

  const calcAliq = (anexo: "III" | "V") => {
    const tabela = TABELAS_SIMPLES_2026[anexo];
    const faixa =
      tabela.find((f) => rbt12Base <= f.limiteSuperior) ||
      tabela[tabela.length - 1];
    return Math.max(
      0,
      (rbt12Base * faixa.aliquotaNominal - faixa.parcelaDeduzir) / rbt12Base
    );
  };

  const aliqAnexoIII = calcAliq("III");
  const aliqAnexoV = calcAliq("V");

  const dasAnexoIII = fat * aliqAnexoIII;
  const inssComFatorR =
    Math.min(proLaboreIdealNesteMes, TETO_INSS_2026) * aliqInssProLabore;
  const irpfComFatorR = calculateIRPF2026(
    proLaboreIdealNesteMes,
    inssComFatorR,
    0,
    0
  ).valor;
  const custoTotalComFatorR = dasAnexoIII + inssComFatorR + irpfComFatorR;

  const dasAnexoV = fat * aliqAnexoV;
  const inssSemFatorR = SALARIO_MINIMO_2026 * aliqInssProLabore;
  const irpfSemFatorR = 0;
  const custoTotalSemFatorR = dasAnexoV + inssSemFatorR + irpfSemFatorR;

  // Preserva o sinal real para alertar casos em que o IRRF sobre pró-labore elevado supera a economia no DAS
  const saldoEconomiaMensal = custoTotalSemFatorR - custoTotalComFatorR;

  return {
    rbt12Base,
    fs12Total,
    fatorRAtual,
    atingiu28,
    proLaboreIdealNesteMes: Number(proLaboreIdealNesteMes.toFixed(2)),
    faltaNesteMesPara28: Number(faltaNesteMesPara28.toFixed(2)),
    aliqAnexoIII,
    aliqAnexoV,
    dasAnexoIII: Number(dasAnexoIII.toFixed(2)),
    inssComFatorR: Number(inssComFatorR.toFixed(2)),
    irpfComFatorR: Number(irpfComFatorR.toFixed(2)),
    custoTotalComFatorR: Number(custoTotalComFatorR.toFixed(2)),
    dasAnexoV: Number(dasAnexoV.toFixed(2)),
    inssSemFatorR: Number(inssSemFatorR.toFixed(2)),
    irpfSemFatorR,
    custoTotalSemFatorR: Number(custoTotalSemFatorR.toFixed(2)),
    saldoEconomiaMensal: Number(saldoEconomiaMensal.toFixed(2)),
    economiaLiquidaMensal: Number(Math.max(0, saldoEconomiaMensal).toFixed(2)),
    compensaFatorR: saldoEconomiaMensal > 0,
  };
}

export function calculateCustoFuncionario2026(params: {
  salarioBruto: number;
  regime: RegimeEmpresaCLT;
  beneficiosVRPlano: number;
  gastoBrutoVT: number;
  incluirProvisaoMulta40: boolean;
}) {
  const bruto = Math.max(
    0,
    Number.isFinite(params.salarioBruto) ? params.salarioBruto : 0
  );
  const beneficiosVR = Math.max(
    0,
    Number.isFinite(params.beneficiosVRPlano) ? params.beneficiosVRPlano : 0
  );
  const vtBruto = Math.max(
    0,
    Number.isFinite(params.gastoBrutoVT) ? params.gastoBrutoVT : 0
  );

  const { aliquotaFGTS, encargosEmpregador } = parametrosFiscais.trabalhista;

  const aliquotaINSSPatronalTotal =
    params.regime === "simples_geral"
      ? 0
      : params.regime === "anexo_iv"
      ? encargosEmpregador.aliquotaINSSPatronalAnexoIVTotal
      : params.regime === "mei"
      ? encargosEmpregador.aliquotaINSSPatronalMEI
      : encargosEmpregador.aliquotaINSSPatronalLucroPresumidoTotal;

  const fgtsMensal = bruto * aliquotaFGTS;
  const inssPatronalSobreSalario = bruto * aliquotaINSSPatronalTotal;

  const provisao13Base = bruto / 12;
  const encargosSobre13 =
    provisao13Base * (aliquotaFGTS + aliquotaINSSPatronalTotal);
  const provisao13Total = provisao13Base + encargosSobre13;

  const provisaoFeriasBase = (bruto * (4 / 3)) / 12;
  const encargosSobreFerias =
    provisaoFeriasBase * (aliquotaFGTS + aliquotaINSSPatronalTotal);
  const provisaoFeriasTotal = provisaoFeriasBase + encargosSobreFerias;

  const fgtsTotalMensalEProvisoes =
    fgtsMensal +
    provisao13Base * aliquotaFGTS +
    provisaoFeriasBase * aliquotaFGTS;
  const provisaoMultaFGTS = params.incluirProvisaoMulta40
    ? fgtsTotalMensalEProvisoes * encargosEmpregador.aliquotaMultaRescisoriaFGTS
    : 0;

  const descontoMaximoVTFuncionario = bruto * 0.06;
  const custoLiquidoVTEmpresa = Math.max(
    0,
    vtBruto - descontoMaximoVTFuncionario
  );

  const totalEncargosEProvisoes =
    fgtsMensal +
    inssPatronalSobreSalario +
    provisao13Total +
    provisaoFeriasTotal +
    provisaoMultaFGTS;

  const totalBeneficiosEmpresa = beneficiosVR + custoLiquidoVTEmpresa;

  const custoTotalMensalEmpresa =
    bruto + totalEncargosEProvisoes + totalBeneficiosEmpresa;

  const sobrecustoPercentual =
    bruto > 0 ? (custoTotalMensalEmpresa - bruto) / bruto : 0;

  const visaoTrabalhador = calculateSalarioLiquidoCLT({
    salarioBruto: bruto,
    beneficiosMensais: beneficiosVR,
    descontarVT: vtBruto > 0,
  });

  const baseDiv = Math.max(1, custoTotalMensalEmpresa);
  const pctLiquidoTrabalhador =
    (visaoTrabalhador.salarioLiquidoMensal / baseDiv) * 100;
  const pctBeneficios = (totalBeneficiosEmpresa / baseDiv) * 100;
  const pctImpostosEProvisoes = Math.max(
    0,
    100 - pctLiquidoTrabalhador - pctBeneficios
  );

  return {
    aliquotaINSSPatronalTotal,
    fgtsMensal: Number(fgtsMensal.toFixed(2)),
    inssPatronalSobreSalario: Number(inssPatronalSobreSalario.toFixed(2)),
    provisao13Total: Number(provisao13Total.toFixed(2)),
    provisaoFeriasTotal: Number(provisaoFeriasTotal.toFixed(2)),
    provisaoMultaFGTS: Number(provisaoMultaFGTS.toFixed(2)),
    custoLiquidoVTEmpresa: Number(custoLiquidoVTEmpresa.toFixed(2)),
    totalEncargosEProvisoes: Number(totalEncargosEProvisoes.toFixed(2)),
    totalBeneficiosEmpresa: Number(totalBeneficiosEmpresa.toFixed(2)),
    custoTotalMensalEmpresa: Number(custoTotalMensalEmpresa.toFixed(2)),
    sobrecustoPercentual,
    visaoTrabalhador,
    pctLiquidoTrabalhador,
    pctBeneficios,
    pctImpostosEProvisoes,
  };
}
