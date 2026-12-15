import { AnexoSimples } from "@/lib/calculators";

export interface ProfissaoSEO {
  slug: string;
  nome: string;
  tituloSEO: string;
  salarioMedioCLT: number;
  propostaMediaPJ: number;
  beneficiosMediosCLT: number;
  cnaeRecomendadoCodigo: string;
  cnaeRecomendadoSlug: string;
  anexoPadrao: AnexoSimples;
  sujeitoFatorR: boolean;
  resumoMercado2026: string;
  conselhoClasse: string;
  cnaesSecundarios: string[];
  pontoAtencaoFiscal2027: string;
}

export const PROFISSOES_SEO: ProfissaoSEO[] = [
  {
    slug: "desenvolvedor-de-software",
    nome: "Desenvolvedor de Software / Programador",
    tituloSEO: "Calculadora CLT vs PJ para Desenvolvedor e Programador (2026)",
    salarioMedioCLT: 9500,
    propostaMediaPJ: 14500,
    beneficiosMediosCLT: 1200,
    cnaeRecomendadoCodigo: "6201-5/01",
    cnaeRecomendadoSlug: "6201-5-01-desenvolvimento-de-programas-de-computador-sob-encomenda",
    anexoPadrao: "V",
    sujeitoFatorR: true,
    resumoMercado2026:
      "Desenvolvedores Pleno e Sênior conseguem reduzir a alíquota do CNPJ para 6% usando o Fator R (Anexo III) ou até menos quando prestam serviços de suporte/infraestrutura (CNAE 6209-1/00). Cenários de dados, IA, DevOps e Cloud também utilizam esta matriz tributária.",
    conselhoClasse:
      "Sem conselho profissional obrigatório (registro apenas na Junta Comercial, Receita Federal e Prefeitura; dispensa anuidade de conselho).",
    cnaesSecundarios: ["6204-0/00", "6209-1/00", "6311-9/00"],
    pontoAtencaoFiscal2027:
      "Como clientes B2B de tecnologia costumam estar no Lucro Real ou Presumido, a partir de 01/01/2027 vale simular a opção pelo Simples Híbrido (CBS/IBS fora do DAS) para repassar crédito integral quando exigido em contratos corporativos.",
  },
  {
    slug: "medico-plantonista",
    nome: "Médico (Plantonista e Clínico)",
    tituloSEO: "Calculadora CLT vs PJ para Médicos e Plantonistas (2026)",
    salarioMedioCLT: 16000,
    propostaMediaPJ: 24000,
    beneficiosMediosCLT: 900,
    cnaeRecomendadoCodigo: "8630-5/03",
    cnaeRecomendadoSlug: "8630-5-03-atividade-medica-ambulatorial-restrita-a-consultas",
    anexoPadrao: "V",
    sujeitoFatorR: true,
    resumoMercado2026:
      "Médicos que atuam via CNPJ com Fator R (Anexo III) economizam mais de R$ 35.000 por ano em comparação ao vínculo CLT ou Pessoa Física (27,5% de IR), além de contarem com redução de 60% nas alíquotas da Reforma Tributária.",
    conselhoClasse:
      "CRM (Conselho Regional de Medicina) — obrigatório o registro da Pessoa Jurídica médica junto ao CRM estadual antes da emissão de notas para hospitais.",
    cnaesSecundarios: ["8630-5/01", "8630-5/02", "8599-6/04"],
    pontoAtencaoFiscal2027:
      "Serviços médicos contam com redução de 60% na alíquota padrão da CBS em 2027 (estimativa de 4,16% fora do Simples), mantendo atrativa a comparação entre Simples Nacional Anexo III (via Fator R) e Lucro Presumido em faixas de faturamento elevadas.",
  },
  {
    slug: "dentista-e-odontologo",
    nome: "Cirurgião-Dentista e Odontólogo",
    tituloSEO: "Calculadora CLT vs PJ para Dentistas e Odontólogos (2026)",
    salarioMedioCLT: 7500,
    propostaMediaPJ: 12000,
    beneficiosMediosCLT: 700,
    cnaeRecomendadoCodigo: "8630-5/04",
    cnaeRecomendadoSlug: "8630-5-04-atividade-odontologica",
    anexoPadrao: "V",
    sujeitoFatorR: true,
    resumoMercado2026:
      "Dentistas que atendem em clínicas parceiras como PJ no Simples Nacional (com Fator R de 28%) pagam a partir de 6% de imposto sobre as notas fiscais, evitando os 27,5% do Carnê-Leão na Pessoa Física.",
    conselhoClasse:
      "CRO (Conselho Regional de Odontologia) — exige inscrição da clínica ou Sociedade Limitada Unipessoal (SLU) no CRO e indicação de responsável técnico.",
    cnaesSecundarios: ["8650-0/99", "8599-6/04"],
    pontoAtencaoFiscal2027:
      "A odontologia possui redução setorial de 60% na CBS/IBS e permite equiparação ou planejamento no Lucro Presumido quando há alto custo de insumos ou folha; para atendimento B2C em consultório, o Simples dentro do DAS preserva menor complexidade.",
  },
  {
    slug: "psicologo-e-terapeuta",
    nome: "Psicólogo Clínico e Organizacional",
    tituloSEO: "Calculadora CLT vs PJ para Psicólogos (2026)",
    salarioMedioCLT: 5000,
    propostaMediaPJ: 8000,
    beneficiosMediosCLT: 700,
    cnaeRecomendadoCodigo: "8650-0/03",
    cnaeRecomendadoSlug: "8650-0-03-atividades-de-psicologia-e-psicanalise",
    anexoPadrao: "V",
    sujeitoFatorR: true,
    resumoMercado2026:
      "Com o avanço de plataformas de terapia online e credenciamento por convênios, abrir CNPJ no Simples Nacional com Fator R reduz o imposto inicial de 15,5% para 6% e elimina a bitributação do Carnê-Leão.",
    conselhoClasse:
      "CRP (Conselho Regional de Psicologia) — necessário cadastro de PJ prestadora de serviços psicológicos junto ao CRP regional e acompanhamento do Recibo Saúde na PF quando aplicável.",
    cnaesSecundarios: ["8599-6/04", "7020-4/00"],
    pontoAtencaoFiscal2027:
      "Atendimentos de psicologia contam com redução setorial de 60% na CBS a partir de 2027. Para quem fatura até cerca de R$ 17.850/mês, o pró-labore de 28% (até R$ 5.000) segue isento de IRRF pela Lei nº 15.270/2025.",
  },
  {
    slug: "nutricionista-clinico-e-esportivo",
    nome: "Nutricionista Clínico, Esportivo e RT",
    tituloSEO: "Calculadora CLT vs PJ para Nutricionistas (2026)",
    salarioMedioCLT: 4600,
    propostaMediaPJ: 7200,
    beneficiosMediosCLT: 650,
    cnaeRecomendadoCodigo: "8650-0/02",
    cnaeRecomendadoSlug: "8650-0-02-atividades-de-profissionais-da-nutricao",
    anexoPadrao: "V",
    sujeitoFatorR: true,
    resumoMercado2026:
      "Nutricionistas que prestam consultoria e atendimento clínico via CNPJ reduzem a alíquota do Simples de 15,5% para 6% calibrando o pró-labore em 28% (Fator R). Pró-labore até R$ 5.000 fica isento de IRRF na fonte pela Lei nº 15.270/2025.",
    conselhoClasse:
      "CRN (Conselho Regional de Nutricionistas) — exige registro da empresa e Certidão de Registro e Quitação (CRQ) especialmente para atuação como Responsável Técnico (RT) em UANs e indústrias.",
    cnaesSecundarios: ["8599-6/04", "8650-0/99"],
    pontoAtencaoFiscal2027:
      "Na transição para 2027, a nutrição enquadra-se na faixa de 60% de redução na CBS/IBS como serviço de saúde. Para consultorias contínuas a restaurantes e academias (B2B), avalie se o contratante exige destaque de crédito fiscal.",
  },
  {
    slug: "engenheiro-civil-e-projetos",
    nome: "Engenheiro (Civil, Produção, Elétrica e Projetos)",
    tituloSEO: "Calculadora CLT vs PJ para Engenheiros (2026)",
    salarioMedioCLT: 10500,
    propostaMediaPJ: 15500,
    beneficiosMediosCLT: 1100,
    cnaeRecomendadoCodigo: "7112-0/00",
    cnaeRecomendadoSlug: "7112-0-00-servicos-de-engenharia",
    anexoPadrao: "V",
    sujeitoFatorR: true,
    resumoMercado2026:
      "Com a demanda de obras, infraestrutura e segurança do trabalho, construtoras contratam engenheiros via PJ (CNAE 7112-0/00). Com o Fator R calibrado em 28%, o DAS cai de 15,5% para 6% iniciais no Simples Nacional.",
    conselhoClasse:
      "CREA (Conselho Regional de Engenharia e Agronomia) — registro da PJ obrigatório e emissão de ART (Anotação de Responsabilidade Técnica) vinculada ao CNPJ/profissional.",
    cnaesSecundarios: ["7119-7/04", "7119-7/03", "7490-1/04"],
    pontoAtencaoFiscal2027:
      "Engenheiros sujeitos ao CREA contam com redução de 30% na alíquota da CBS em 2027 (estimada em ~7,28% fora do Simples). Atenção ao contratar pelo Anexo IV caso execute obra física (exige CPP de 20% à parte), distinto de projetos e laudos.",
  },
  {
    slug: "arquiteto-e-urbanista",
    nome: "Arquiteto e Urbanista",
    tituloSEO: "Calculadora CLT vs PJ para Arquitetos (2026)",
    salarioMedioCLT: 7000,
    propostaMediaPJ: 10500,
    beneficiosMediosCLT: 850,
    cnaeRecomendadoCodigo: "7111-1/00",
    cnaeRecomendadoSlug: "7111-1-00-servicos-de-arquitetura",
    anexoPadrao: "V",
    sujeitoFatorR: true,
    resumoMercado2026:
      "Arquitetos e urbanistas com o CNAE 7111-1/00 reduzem a tributação inicial de 15,5% (Anexo V) para 6% no Anexo III calibrando o pró-labore/folha em 28% (Fator R), incluindo estúdios de projetos e modelagem BIM.",
    conselhoClasse:
      "CAU (Conselho de Arquitetura e Urbanismo) — exige registro de Sociedade Unipessoal ou escritório no CAU/UF e emissão de RRT (Registro de Responsabilidade Técnica).",
    cnaesSecundarios: ["7410-2/02", "7119-7/03"],
    pontoAtencaoFiscal2027:
      "Arquitetura dispõe de redução de 30% na CBS/IBS como profissão intelectual regulamentada. Se o escritório atende prioritariamente clientes Pessoa Física (projetos residenciais), manter a CBS dentro do DAS tradicional costuma preservar menor carga tributária.",
  },
  {
    slug: "advogado-associado",
    nome: "Advogado Associado / Sociedade Unipessoal de Advocacia",
    tituloSEO: "Calculadora CLT vs PJ para Advogados (Anexo IV 4,5% em 2026)",
    salarioMedioCLT: 7500,
    propostaMediaPJ: 11000,
    beneficiosMediosCLT: 900,
    cnaeRecomendadoCodigo: "6911-7/01",
    cnaeRecomendadoSlug: "6911-7-01-servicos-advocaticios",
    anexoPadrao: "IV",
    sujeitoFatorR: false,
    resumoMercado2026:
      "A Sociedade Individual de Advocacia inicia com alíquota de apenas 4,5% no Anexo IV do Simples Nacional, dispensando Fator R, mas exige atenção ao recolhimento patronal de 20% de INSS (CPP) sobre o pró-labore.",
    conselhoClasse:
      "OAB (Ordem dos Advogados do Brasil) — sociedade unipessoal registrada exclusivamente na Seccional da OAB (sem registro na Junta Comercial), vedada inclusão de CNAEs comerciais.",
    cnaesSecundarios: [],
    pontoAtencaoFiscal2027:
      "A advocacia tem redução de 30% na CBS em 2027. Pelo fato de o Anexo IV já pagar 20% de CPP à parte sobre a folha/pró-labore, compare anualmente o Simples Nacional com o Lucro Presumido quando a folha de advogados CLT crescer.",
  },
  {
    slug: "analista-de-marketing-e-trafego",
    nome: "Especialista em Marketing Digital e Tráfego Pago",
    tituloSEO: "Calculadora CLT vs PJ para Marketing Digital e Gestor de Tráfego (2026)",
    salarioMedioCLT: 5500,
    propostaMediaPJ: 8500,
    beneficiosMediosCLT: 750,
    cnaeRecomendadoCodigo: "7319-0/02",
    cnaeRecomendadoSlug: "7319-0-02-promocao-de-vendas",
    anexoPadrao: "III",
    sujeitoFatorR: false,
    resumoMercado2026:
      "Profissionais de marketing, social media, copywriting e gestão de tráfego com CNAE 7319-0/02 podem atuar como MEI (até R$ 81 mil/ano) ou Microempresa no Anexo III pagando 6% diretos, sem depender de Fator R.",
    conselhoClasse:
      "Sem conselho profissional obrigatório — formalização direta via Portal do Empreendedor (MEI) ou Junta Comercial/Redesim como SLU.",
    cnaesSecundarios: ["7319-0/03", "7311-4/00", "7410-2/03"],
    pontoAtencaoFiscal2027:
      "Atenção ao reajuste do DAS MEI em 2027 (previsto em R$ 92,15/mês para serviços sobre salário mínimo de R$ 1.743,00) e ao cuidado na separação de CNAEs: agenciamento publicitário pleno (7311-4/00) não entra no MEI e exige Fator R.",
  },
  {
    slug: "consultor-empresarial-e-pm",
    nome: "Consultor Empresarial, Financeiro e Product Manager (PM)",
    tituloSEO: "Calculadora CLT vs PJ para Consultores e Product Managers (2026)",
    salarioMedioCLT: 12000,
    propostaMediaPJ: 18000,
    beneficiosMediosCLT: 1400,
    cnaeRecomendadoCodigo: "7020-4/00",
    cnaeRecomendadoSlug: "7020-4-00-atividades-de-consultoria-em-gestao-empresarial",
    anexoPadrao: "V",
    sujeitoFatorR: true,
    resumoMercado2026:
      "Para salários acima de R$ 10.000, o desconto de 27,5% do IRPF na CLT consome grande parte da renda. Como PJ no Anexo III (via Fator R de 28%), a economia anual frequentemente ultrapassa R$ 25.000.",
    conselhoClasse:
      "CRA (Conselho Regional de Administração) pode ser exigido apenas quando o contrato social envolver atividades privativas de administração ou auditoria financeira regulada; consultorias estratégicas livres atuam sem conselho.",
    cnaesSecundarios: ["8211-3/00", "7319-0/02", "8599-6/04"],
    pontoAtencaoFiscal2027:
      "Consultorias B2B não contam com alíquota reduzida de CBS (sujeitas aos 10,4% padrão fora do Simples a partir de 2027). Manter o Simples Nacional dentro do DAS costuma proteger margem, salvo quando o contratante exigir crédito cheio via Simples Híbrido.",
  },
];

export const PROFISSOES_REDIRECT_MAP: Record<string, string> = {
  "engenheiro-de-dados-e-ia": "/clt-vs-pj/profissao/desenvolvedor-de-software",
  "devops-e-arquitetura-cloud": "/clt-vs-pj/profissao/desenvolvedor-de-software",
  "enfermeiro-hospitalar-e-auditor": "/cnae/8650-0-01-atividades-de-enfermagem",
  "fisioterapeuta-e-pilates": "/cnae/8650-0-04-atividades-de-fisioterapia",
  "engenheiro-seguranca-do-trabalho": "/clt-vs-pj/profissao/engenheiro-civil-e-projetos",
  "projetista-bim-e-cad": "/cnae/7119-7-03-servicos-de-desenho-tecnico-relacionados-a-arquitetura-e-engenharia",
  "designer-ux-ui-e-produto": "/cnae/7410-2-03-design-de-produto-e-design-grafico",
  "editor-de-video-e-motion-designer": "/cnae/5912-0-99-atividades-de-pos-producao-cinematografica-edicao-de-video",
  "representante-comercial-e-vendas": "/cnae/4619-2-00-representantes-comerciais-e-agentes-do-comercio",
  "contador-e-consultor-fiscal": "/cnae/6920-6-01-atividades-de-contabilidade",
  "corretor-de-imoveis": "/cnae/6821-8-01-corretagem-na-compra-e-venda-e-avaliacao-de-imoveis",
  "assistente-administrativo-e-bpo": "/cnae/8211-3-00-servicos-combinados-de-escritorio-e-apoio-administrativo",
  "personal-trainer-e-educador-fisico": "/cnae/8591-1-00-ensino-de-esportes-personal-trainer",
  "professor-de-ingles-e-idiomas": "/cnae/8593-7-00-ensino-de-idiomas",
};

import {
  FAIXAS_SALARIAIS_SEO,
  getNearestSalarioSEO,
} from "./faixas-salariais";

export { FAIXAS_SALARIAIS_SEO, getNearestSalarioSEO };

export function getProfissaoBySlug(slug: string): ProfissaoSEO | undefined {
  return PROFISSOES_SEO.find((p) => p.slug === slug);
}
