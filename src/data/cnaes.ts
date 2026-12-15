import { AnexoSimples } from "@/lib/calculators";

export interface CNAEItem {
  codigo: string;
  codigoLimpo: string;
  slug: string;
  titulo: string;
  nomePopular: string;
  categoria:
    | "Tecnologia e TI"
    | "Saúde e Medicina"
    | "Engenharia e Arquitetura"
    | "Marketing, Design e Digital"
    | "Consultoria e Gestão"
    | "Comércio e E-commerce"
    | "Educação e Treinamentos"
    | "Serviços Administrativos";
  anexo: AnexoSimples;
  fatorR: boolean;
  permiteMEI: boolean;
  aliquotaInicialNominal: number;
  reducaoIVA2026: number; // 0 = padrão, 0.30 = profissão regulamentada, 0.60 = saúde/educação
  atividadesCompreendidas: string[];
  dicaTributaria2026: string;
  itemLC116?: string;
  issTipico?: string;
  naoCompreende?: string[];
}

export const CNAES_DATA: CNAEItem[] = [
  // ================= TECNOLOGIA E TI =================
  {
    codigo: "6201-5/01",
    codigoLimpo: "6201501",
    slug: "6201-5-01-desenvolvimento-de-programas-de-computador-sob-encomenda",
    titulo: "Desenvolvimento de programas de computador sob encomenda",
    nomePopular: "Programador / Desenvolvedor de Software PJ",
    categoria: "Tecnologia e TI",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.3,
    atividadesCompreendidas: [
      "Desenvolvimento de sistemas web, mobile e desktop sob medida para clientes",
      "Codificação e programação front-end, back-end e full-stack como PJ",
      "Customização de softwares de terceiros e integração de APIs",
    ],
    dicaTributaria2026:
      "Inicia no Anexo V (15,5%), porém está sujeito ao Fator R: mantendo pró-labore em 28% do faturamento, a tributação cai para 6% no Anexo III.",
    itemLC116: "1.01 — Análise e desenvolvimento de sistemas / 1.07 — Suporte técnico",
    issTipico: "2% a 5% conforme município (embutido no DAS no Simples Nacional)",
    naoCompreende: [
      "Venda ou licenciamento de software de prateleira pronto (exige CNAE 6203-1/00 ou 6202-3/00)",
      "Consultoria pura em arquitetura/estratégia de TI sem entrega de código (CNAE 6204-0/00)",
      "Manutenção física de computadores e redes/hardware (CNAE 9511-8/00)",
    ],
  },
  {
    codigo: "6201-5/02",
    codigoLimpo: "6201502",
    slug: "6201-5-02-web-design",
    titulo: "Web design e desenvolvimento de interfaces web",
    nomePopular: "Web Designer e Desenvolvedor Front-End PJ",
    categoria: "Tecnologia e TI",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.3,
    atividadesCompreendidas: [
      "Criação de páginas web, landing pages, portais e e-commerces",
      "Desenvolvimento de interfaces front-end e prototipação",
      "Manutenção visual e estrutural de sites corporativos",
    ],
    dicaTributaria2026:
      "Tributado pelo Anexo V, porém migra para o Anexo III (6%) ao manter folha/pró-labore a partir de 28% (Fator R).",
    itemLC116: "1.01 / 1.04 — Elaboração de programas de computadores e páginas eletrônicas",
    issTipico: "2% a 5% conforme município (embutido no DAS no Simples Nacional)",
    naoCompreende: [
      "Hospedagem de sites e infraestrutura em nuvem contínua (CNAE 6311-9/00)",
      "Design gráfico impresso e identidade visual offline (CNAE 7410-2/03)",
      "Gestão de tráfego pago e campanhas de mídia (CNAE 7319-0/02)",
    ],
  },
  {
    codigo: "6202-3/00",
    codigoLimpo: "6202300",
    slug: "6202-3-00-desenvolvimento-e-licenciamento-de-programas-customizaveis",
    titulo: "Desenvolvimento e licenciamento de programas de computador customizáveis",
    nomePopular: "SaaS e Licenciamento de Software Customizável",
    categoria: "Tecnologia e TI",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.3,
    atividadesCompreendidas: [
      "Criação e comercialização de plataformas SaaS customizáveis",
      "Licenciamento de módulos de ERP, CRM e automações de IA",
      "Adaptação de software próprio às necessidades de empresas clientes",
    ],
    dicaTributaria2026:
      "Excelente para Micro-SaaS e consultorias de IA. Utilize o Fator R (28% de folha/pró-labore) para tributar pelo Anexo III (6%) em vez de 15,5%.",
    itemLC116: "1.05 — Licenciamento ou cessão de direito de uso de programas de computação",
    issTipico: "2% a 5% conforme município (ou regime próprio no Lucro Presumido)",
    naoCompreende: [
      "Programação estritamente sob encomenda sem cessão de licença própria (CNAE 6201-5/01)",
      "Softwares padronizados vendidos sem qualquer customização ao cliente (CNAE 6203-1/00)",
      "Hospedagem isolada de dados sem licenciamento de software (CNAE 6311-9/00)",
    ],
  },
  {
    codigo: "6203-1/00",
    codigoLimpo: "6203100",
    slug: "6203-1-00-desenvolvimento-e-licenciamento-de-programas-nao-customizaveis",
    titulo: "Desenvolvimento e licenciamento de programas de computador não-customizáveis",
    nomePopular: "Apps Mobile, Jogos Digitais e SaaS de Prateleira",
    categoria: "Tecnologia e TI",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.3,
    atividadesCompreendidas: [
      "Venda de assinaturas de aplicativos prontos (App Store, Google Play, SaaS)",
      "Licenciamento de softwares padronizados e plugins",
      "Desenvolvimento de jogos eletrônicos e ferramentas digitais",
    ],
    dicaTributaria2026:
      "Indicada para quem recebe da Apple, Google Play ou Stripe por assinaturas de software pronto. Com Fator R (28%), paga apenas 6% no Anexo III.",
    itemLC116: "1.05 — Licenciamento ou cessão de direito de uso de programas padronizados",
    issTipico: "2% a 5% sobre licenciamento (ISS recolhido via DAS no Simples Nacional)",
    naoCompreende: [
      "Implantação, personalização profunda ou desenvolvimento sob medida (CNAE 6201-5/01 ou 6202-3/00)",
      "Receita de publicidade em portais e blogs sem licença de app (CNAE 6319-4/00)",
    ],
  },
  {
    codigo: "6204-0/00",
    codigoLimpo: "6204000",
    slug: "6204-0-00-consultoria-em-tecnologia-da-informacao",
    titulo: "Consultoria em tecnologia da informação",
    nomePopular: "Consultor de TI, Dados, Cloud, DevOps e IA",
    categoria: "Tecnologia e TI",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.3,
    atividadesCompreendidas: [
      "Consultoria em arquitetura de software, segurança da informação e Cloud",
      "Projetos de Engenharia de Dados, BI e implementação de Inteligência Artificial",
      "Auditoria de sistemas e avaliação técnica de infraestrutura de TI",
    ],
    dicaTributaria2026:
      "Muito exigido por empresas brasileiras e do exterior (exportação de serviços de TI tem isenção de PIS, COFINS e ISS!). No mercado interno, ative o Fator R para cair para 6% no Anexo III.",
    itemLC116: "1.06 — Assessoria e consultoria em informática",
    issTipico: "2% a 5% no mercado interno (isento de ISS/PIS/COFINS na exportação qualificada)",
    naoCompreende: [
      "Suporte técnico operacional e manutenção rotineira de redes/helpdesk (CNAE 6209-1/00)",
      "Consultoria em gestão empresarial, RH ou finanças (CNAE 7020-4/00)",
    ],
  },
  {
    codigo: "6209-1/00",
    codigoLimpo: "6209100",
    slug: "6209-1-00-suporte-tecnico-manutencao-e-outros-servicos-em-ti",
    titulo: "Suporte técnico, manutenção e outros serviços em tecnologia da informação",
    nomePopular: "Suporte Técnico de TI, SysAdmin e Infraestrutura",
    categoria: "Tecnologia e TI",
    anexo: "III",
    fatorR: false,
    permiteMEI: false,
    aliquotaInicialNominal: 0.06,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Suporte técnico remoto ou presencial a sistemas e redes",
      "Configuração de servidores, bancos de dados e manutenção de rotina",
      "Recuperação de dados e instalação de softwares corporativos",
    ],
    dicaTributaria2026:
      "Vantagem enorme: este CNAE entra DIRETO no Anexo III (6% inicial) sem precisar atingir 28% de pró-labore (sem Fator R), economizando muito INSS!",
  },
  {
    codigo: "6311-9/00",
    codigoLimpo: "6311900",
    slug: "6311-9-00-tratamento-de-dados-provedores-de-servicos-de-aplicacao-e-hospedagem",
    titulo: "Tratamento de dados, provedores de serviços de aplicação e serviços de hospedagem na internet",
    nomePopular: "Engenharia de Dados, Hospedagem Cloud e Processamento",
    categoria: "Tecnologia e TI",
    anexo: "III",
    fatorR: false,
    permiteMEI: false,
    aliquotaInicialNominal: 0.06,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Processamento e tratamento de dados para empresas",
      "Serviços de hospedagem de sites, bancos de dados e aplicações em nuvem",
      "Gestão de armazenamento e infraestrutura web",
    ],
    dicaTributaria2026:
      "Tributado diretamente no Anexo III (6% inicial) sem depender da trava de 28% do Fator R; alternativa regular para infraestrutura cloud e pipelines de dados.",
    itemLC116: "1.03 — Processamento, armazenamento ou hospedagem de dados e aplicações",
    issTipico: "2% a 5% conforme município (embutido no DAS no Simples Nacional)",
    naoCompreende: [
      "Programação de software sob encomenda (CNAE 6201-5/01)",
      "Portais de notícias/conteúdo monetizados por publicidade (CNAE 6319-4/00)",
    ],
  },
  {
    codigo: "6319-4/00",
    codigoLimpo: "6319400",
    slug: "6319-4-00-portais-provedores-de-conteudo-e-outros-servicos-de-informacao-na-internet",
    titulo: "Portais, provedores de conteúdo e outros serviços de informação na internet",
    nomePopular: "Portais de Conteúdo, Blogs (Google AdSense) e Criadores Digitais",
    categoria: "Tecnologia e TI",
    anexo: "III",
    fatorR: false,
    permiteMEI: false,
    aliquotaInicialNominal: 0.06,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Operação de portais web, diretórios, comparadores e sites de ferramentas",
      "Monetização de sites via Google AdSense e redes programáticas de anúncios",
      "Publicação de conteúdo informativo e utilitário na internet",
    ],
    dicaTributaria2026:
      "Enquadramento usual para receitas recebidas em dólar do Google AdSense no Brasil: tributa direto no Anexo III (6% inicial sem Fator R) e, quando caracterizada exportação de serviço para o exterior (Google LLC), pode segregar PIS, COFINS e ISS reduzindo o DAS efetivo.",
  },

  // ================= SAÚDE E MEDICINA =================
  {
    codigo: "8630-5/01",
    codigoLimpo: "8630501",
    slug: "8630-5-01-atividade-medica-ambulatorial-com-recursos-para-procedimentos-cirurgicos",
    titulo: "Atividade médica ambulatorial com recursos para realização de procedimentos cirúrgicos",
    nomePopular: "Médico Cirurgião e Clínica Médica Cirúrgica PJ",
    categoria: "Saúde e Medicina",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.6,
    atividadesCompreendidas: [
      "Procedimentos médicos e cirurgias ambulatoriais",
      "Atuação de médicos cirurgiões e anestesistas em hospitais via PJ",
      "Clínicas médicas especializadas com pequenos procedimentos",
    ],
    dicaTributaria2026:
      "Possui redução de 60% na Reforma Tributária (CBS/IBS) e cai de 15,5% para 6% no Simples Nacional com o Fator R (28% de folha).",
  },
  {
    codigo: "8630-5/02",
    codigoLimpo: "8630502",
    slug: "8630-5-02-atividade-medica-ambulatorial-com-recursos-para-exames-complementares",
    titulo: "Atividade médica ambulatorial com recursos para realização de exames complementares",
    nomePopular: "Médico Diagnóstico, Ultrassonografia e Exames PJ",
    categoria: "Saúde e Medicina",
    anexo: "III",
    fatorR: false,
    permiteMEI: false,
    aliquotaInicialNominal: 0.06,
    reducaoIVA2026: 0.6,
    atividadesCompreendidas: [
      "Consultas médicas acompanhadas de exames diagnósticos complementares",
      "Laudos médicos de imagem, cardiologia, oftalmologia e dermatologia",
      "Clínicas médicas de diagnóstico ambulatorial",
    ],
    dicaTributaria2026:
      "Grande vantagem: o CNAE 8630-5/02 é enquadrado diretamente no Anexo III (6%) pela LC 123/2006, além de ter 60% de redução no IVA Dual!",
  },
  {
    codigo: "8630-5/03",
    codigoLimpo: "8630503",
    slug: "8630-5-03-atividade-medica-ambulatorial-restrita-a-consultas",
    titulo: "Atividade médica ambulatorial restrita a consultas",
    nomePopular: "Médico PJ (Consultas e Plantões Clínicos)",
    categoria: "Saúde e Medicina",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.6,
    atividadesCompreendidas: [
      "Consultas médicas em clínicas, consultórios e telemedicina",
      "Plantões médicos clínicos em hospitais e prontos-socorros como PJ",
      "Atendimento médico especializado sem realização de cirurgias",
    ],
    dicaTributaria2026:
      "Com a Reforma Tributária (CBS/IBS), serviços médicos contam com redução de 60% na alíquota padrão do IVA! No Simples Nacional, o Fator R derruba o imposto de 15,5% para 6%.",
    itemLC116: "4.01 — Medicina e biomedicina",
    issTipico: "2% a 5% (muitos municípios aplicam ISS fixo para sociedades uniprofissionais fora do Simples)",
    naoCompreende: [
      "Internação hospitalar com leitos e cirurgias de grande porte (CNAEs 8610-1/01 ou 8630-5/01)",
      "Serviços de enfermagem ou fisioterapia independentes (CNAEs 8650-0/01 e 8650-0/04)",
    ],
  },
  {
    codigo: "8630-5/04",
    codigoLimpo: "8630504",
    slug: "8630-5-04-atividade-odontologica",
    titulo: "Atividade odontológica",
    nomePopular: "Dentista e Clínica Odontológica PJ",
    categoria: "Saúde e Medicina",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.6,
    atividadesCompreendidas: [
      "Consultas e procedimentos odontológicos em geral",
      "Ortodontia, implantodontia, estética orofacial e endodontia",
      "Atendimento odontológico em clínicas parceiras via contrato PJ",
    ],
    dicaTributaria2026:
      "A odontologia possui redução de 60% na alíquota da Reforma Tributária e pode tributar em apenas 6% no Simples Nacional mantendo 28% de folha/pró-labore (Fator R).",
    itemLC116: "4.12 — Odontologia",
    issTipico: "2% a 5% conforme município (embutido no DAS no Simples Nacional)",
    naoCompreende: [
      "Fabricação isolada de próteses dentárias por laboratório protético (CNAE 3250-7/06)",
      "Comércio varejista avulso de produtos de higiene bucal sem atendimento clínico",
    ],
  },
  {
    codigo: "8650-0/01",
    codigoLimpo: "8650001",
    slug: "8650-0-01-atividades-de-enfermagem",
    titulo: "Atividades de enfermagem",
    nomePopular: "Enfermeiro PJ, Home Care e Auditoria em Saúde",
    categoria: "Saúde e Medicina",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.6,
    atividadesCompreendidas: [
      "Serviços de enfermagem hospitalar, auditoria e gestão em saúde",
      "Atendimento domiciliar (Home Care) e curativos especializados",
      "Consultoria de enfermagem materno-infantil e obstétrica",
    ],
    dicaTributaria2026:
      "Utilizando o Fator R (28% de pró-labore), enfermeiros PJ saem do Anexo V (15,5%) e pagam apenas 6% no Anexo III.",
  },
  {
    codigo: "8650-0/02",
    codigoLimpo: "8650002",
    slug: "8650-0-02-atividades-de-profissionais-da-nutricao",
    titulo: "Atividades de profissionais da nutrição",
    nomePopular: "Nutricionista Clínico, Esportivo e Consultoria Alimentar PJ",
    categoria: "Saúde e Medicina",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.6,
    atividadesCompreendidas: [
      "Consultas de nutrição clínica, esportiva e funcional (presencial e online)",
      "Responsabilidade técnica (RT) e consultoria nutricional para restaurantes",
      "Elaboração de cardápios e planos alimentares individualizados",
    ],
    dicaTributaria2026:
      "Nutricionistas PJ usam o Fator R para reduzir a alíquota do Simples de 15,5% para 6% e contam com 60% de desconto na Reforma Tributária.",
    itemLC116: "4.09 — Nutrição / 4.08 — Terapia ocupacional, fisioterapia e fonoaudiologia (área de saúde)",
    issTipico: "2% a 5% conforme município (embutido no DAS no Simples Nacional)",
    naoCompreende: [
      "Venda direta de suplementos alimentares ou marmitas prontas (exige CNAE comercial 4729-6 ou 5620-1/04)",
      "Prescrição médica ou atendimento clínico privativo de medicina (CNAE 8630-5/03)",
    ],
  },
  {
    codigo: "8650-0/03",
    codigoLimpo: "8650003",
    slug: "8650-0-03-atividades-de-psicologia-e-psicanalise",
    titulo: "Atividades de psicologia e psicanálise",
    nomePopular: "Psicólogo e Terapeuta PJ (Clínica e Online)",
    categoria: "Saúde e Medicina",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.6,
    atividadesCompreendidas: [
      "Atendimento psicológico individual ou em grupo (presencial e telepsicologia)",
      "Avaliação psicológica, neuropsicológica e psicodiagnóstico",
      "Prestação de serviços de saúde mental para clínicas e convênios",
    ],
    dicaTributaria2026:
      "Psicólogos com faturamento acima de R$ 5.000/mês pagam muito menos imposto como PJ no Simples Nacional com Fator R (Anexo III - 6%) do que na pessoa física.",
    itemLC116: "4.16 — Psicologia",
    issTipico: "2% a 5% conforme município (embutido no DAS no Simples Nacional)",
    naoCompreende: [
      "Consultoria organizacional genérica em RH ou recrutamento fora de psicologia (CNAE 7020-4/00 ou 7810-8/00)",
      "Atendimento psiquiátrico com prescrição medicamentosa (CNAE médico 8630-5/03)",
    ],
  },
  {
    codigo: "8650-0/04",
    codigoLimpo: "8650004",
    slug: "8650-0-04-atividades-de-fisioterapia",
    titulo: "Atividades de fisioterapia",
    nomePopular: "Fisioterapeuta e Estúdio de Pilates PJ",
    categoria: "Saúde e Medicina",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.6,
    atividadesCompreendidas: [
      "Atendimento fisioterapêutico clínico, domiciliar (home care) e hospitalar",
      "Estúdio de pilates fisioterapêutico, reabilitação motora e esportiva",
      "Sessões terapêuticas e reabilitação postural",
    ],
    dicaTributaria2026:
      "Na LC 155/2016, a fisioterapia inicia no Anexo V (15,5%), mas migra para o Anexo III (6% inicial) mantendo folha e pró-labore a partir de 28% (Fator R), além da redução de 60% no IVA da saúde.",
    itemLC116: "4.08 — Terapia ocupacional, fisioterapia e fonoaudiologia",
    issTipico: "2% a 5% conforme município (embutido no DAS no Simples Nacional)",
    naoCompreende: [
      "Academia de ginástica tradicional e musculação desportiva (CNAE 9313-1/00)",
      "Estética facial/corporal sem finalidade fisioterapêutica (CNAE 9602-5/02)",
    ],
  },
  {
    codigo: "8650-0/06",
    codigoLimpo: "8650006",
    slug: "8650-0-06-atividades-de-fonoaudiologia",
    titulo: "Atividades de fonoaudiologia",
    nomePopular: "Fonoaudiólogo Clínico e Infantil PJ",
    categoria: "Saúde e Medicina",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.6,
    atividadesCompreendidas: [
      "Terapia fonoaudiológica infantil e adulta em clínicas e escolas",
      "Audiometria, reabilitação da fala, linguagem e motricidade orofacial",
      "Atendimento para convênios e clínicas multidisciplinares (ABA/TEA)",
    ],
    dicaTributaria2026:
      "Enquadrada no Anexo V (15,5%) pela LC 123/2006 com regra do Fator R: com folha/pró-labore de 28% do faturamento, a alíquota cai para 6% no Anexo III e conta com redução de 60% no IVA Dual.",
  },
  {
    codigo: "8650-0/99",
    codigoLimpo: "8650099",
    slug: "8650-0-99-biomedicina-estetica-e-outros-profissionais-de-saude",
    titulo: "Atividades de profissionais da área de saúde não especificadas anteriormente",
    nomePopular: "Biomedicina Estética, Quiropraxia e Optometria PJ",
    categoria: "Saúde e Medicina",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.6,
    atividadesCompreendidas: [
      "Procedimentos e consultoria em Biomedicina Estética por profissional habilitado",
      "Atividades de quiropraxia, optometria e práticas complementares em saúde",
      "Atendimento clínico especializado não enquadrado como MEI",
    ],
    dicaTributaria2026:
      "Não permite MEI por ser profissão regulamentada da saúde. Inicia no Anexo V (15,5%) e reduz para 6% no Anexo III mantendo Fator R igual ou superior a 28%.",
  },

  // ================= ENGENHARIA E ARQUITETURA =================
  {
    codigo: "7112-0/00",
    codigoLimpo: "7112000",
    slug: "7112-0-00-servicos-de-engenharia",
    titulo: "Serviços de engenharia",
    nomePopular: "Engenheiro PJ (Civil, Elétrica, Produção, Mecânica)",
    categoria: "Engenharia e Arquitetura",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.3,
    atividadesCompreendidas: [
      "Elaboração de projetos de engenharia civil, elétrica, mecânica e estrutural",
      "Gerenciamento e supervisão técnica de obras e laudos periciais (ART)",
      "Consultoria técnica de engenharia para construtoras e indústrias",
    ],
    dicaTributaria2026:
      "Projetos e consultoria de engenharia usam o Fator R para cair do Anexo V (15,5%) para o Anexo III (6%). Na Reforma Tributária, profissões regulamentadas (CREA) têm redução de 30% no IVA.",
    itemLC116: "7.01 — Engenharia, agronomia, agrimensura, arquitetura, geologia, urbanismo e congêneres",
    issTipico: "2% a 5% conforme município (observada retenção no tomador quando aplicável)",
    naoCompreende: [
      "Execução física de obras civis e empreitadas de construção (CNAEs grupo 4120 — Anexo IV)",
      "Serviços de arquitetura e paisagismo (CNAE 7111-1/00)",
    ],
  },
  {
    codigo: "7111-1/00",
    codigoLimpo: "7111100",
    slug: "7111-1-00-servicos-de-arquitetura",
    titulo: "Serviços de arquitetura",
    nomePopular: "Arquiteto e Urbanista PJ",
    categoria: "Engenharia e Arquitetura",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.3,
    atividadesCompreendidas: [
      "Projetos arquitetônicos residenciais, comerciais e corporativos (RRT)",
      "Planejamento urbano, paisagismo e acompanhamento técnico de reformas",
      "Projetos executivos e detalhamento arquitetônico",
    ],
    dicaTributaria2026:
      "Pela LC 155/2016, serviços de arquitetura iniciam no Anexo V (15,5%) e migram para o Anexo III (6% inicial) mediante Fator R >= 28% (pró-labore/folha), contando ainda com redução de 30% no IVA Dual (CAU).",
    itemLC116: "7.01 — Arquitetura, urbanismo, paisagismo e elaboração de projetos técnicos",
    issTipico: "2% a 5% conforme município (embutido no DAS no Simples Nacional)",
    naoCompreende: [
      "Design de interiores decorativo sem projeto/responsabilidade arquitetônica (CNAE 7410-2/02)",
      "Execução de obra de engenharia civil com mão de obra própria (CNAEs 4120-4/00 — Anexo IV)",
    ],
  },
  {
    codigo: "7119-7/03",
    codigoLimpo: "7119703",
    slug: "7119-7-03-servicos-de-desenho-tecnico-relacionados-a-arquitetura-e-engenharia",
    titulo: "Serviços de desenho técnico relacionados à arquitetura e engenharia",
    nomePopular: "Projetista CAD, Modelagem BIM, Revit e Topografia PJ",
    categoria: "Engenharia e Arquitetura",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.3,
    atividadesCompreendidas: [
      "Modelagem 3D e coordenação de projetos em plataforma BIM / Revit / AutoCAD",
      "Desenho técnico especializado para escritórios de engenharia e arquitetura",
      "Detalhamento de plantas técnicas e maquetes eletrônicas",
    ],
    dicaTributaria2026:
      "Projetistas CAD/BIM enquadram no Anexo III (6%) ativando o Fator R (28% de pró-labore).",
  },
  {
    codigo: "7119-7/04",
    codigoLimpo: "7119704",
    slug: "7119-7-04-servicos-de-pericia-tecnica-relacionados-a-seguranca-do-trabalho",
    titulo: "Serviços de perícia técnica relacionados à segurança do trabalho",
    nomePopular: "Engenheiro e Técnico de Segurança do Trabalho (SST / PGR / LTCAT)",
    categoria: "Engenharia e Arquitetura",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.3,
    atividadesCompreendidas: [
      "Elaboração de laudos PGR, LTCAT, PCMSO e envios ao eSocial SST",
      "Perícias técnicas trabalhistas de insalubridade e periculosidade",
      "Consultoria em normas regulamentadoras (NRs) para empresas",
    ],
    dicaTributaria2026:
      "Com a obrigatoriedade de atualização do PGR/SST em 2026, este CNAE está em alta demanda e tributa em 6% no Anexo III via Fator R.",
  },
  {
    codigo: "4321-5/00",
    codigoLimpo: "4321500",
    slug: "4321-5-00-instalacao-e-manutencao-eletrica-energia-solar",
    titulo: "Instalação e manutenção elétrica",
    nomePopular: "Instalador de Energia Solar Fotovoltaica, Wallbox e Elétrica",
    categoria: "Engenharia e Arquitetura",
    anexo: "IV",
    fatorR: false,
    permiteMEI: true,
    aliquotaInicialNominal: 0.045,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Instalação de painéis de energia solar fotovoltaica e inversores",
      "Instalação de carregadores veiculares elétricos (Wallbox) residenciais e prediais",
      "Manutenção e instalações elétricas prediais e industriais",
    ],
    dicaTributaria2026:
      "Permite ser MEI para pequenos instaladores e, como Microempresa, inicia com alíquota nominal de apenas 4,5% no Anexo IV!",
  },

  // ================= MARKETING, DESIGN E DIGITAL =================
  {
    codigo: "7319-0/02",
    codigoLimpo: "7319002",
    slug: "7319-0-02-promocao-de-vendas",
    titulo: "Promoção de vendas",
    nomePopular: "Gestor de Tráfego, Social Media, Copywriter e Marketing Digital",
    categoria: "Marketing, Design e Digital",
    anexo: "III",
    fatorR: false,
    permiteMEI: true,
    aliquotaInicialNominal: 0.06,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Promoção de vendas e campanhas promocionais digitais",
      "Atividades de lançador digital, coprodutor, agência de lançamentos e social media",
      "Gestão de tráfego pago, funis de vendas e marketing direto",
    ],
    dicaTributaria2026:
      "Um dos códigos mais usados por gestores de tráfego e lançadores digitais: aceita MEI até R$ 81.000/ano e, como Microempresa (ME), entra direto no Anexo III (6% inicial) sem exigir Fator R.",
  },
  {
    codigo: "7311-4/00",
    codigoLimpo: "7311400",
    slug: "7311-4-00-agencias-de-publicidade",
    titulo: "Agências de publicidade",
    nomePopular: "Agência de Marketing, Publicidade e Lançamentos PJ",
    categoria: "Marketing, Design e Digital",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Criação e gestão completa de campanhas publicitárias e mídia paga",
      "Agência de lançamentos digitais, coproduções, branding e tráfego pago",
      "Assessoria de publicidade para marcas e anunciantes",
    ],
    dicaTributaria2026:
      "Sujeito ao Fator R: mantenha a folha/pró-labore em 28% para pagar 6% no Anexo III em vez de 15,5% no Anexo V.",
  },
  {
    codigo: "7319-0/04",
    codigoLimpo: "7319004",
    slug: "7319-0-04-consultoria-em-publicidade",
    titulo: "Consultoria em publicidade",
    nomePopular: "Consultor de Marketing, Growth, SEO e Performance PJ",
    categoria: "Marketing, Design e Digital",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Consultoria especializada em SEO, Growth Hacking e mídia de performance",
      "Planejamento de posicionamento digital e funis de aquisição",
      "Auditoria de campanhas de Google Ads e Meta Ads",
    ],
    dicaTributaria2026:
      "Pode ser combinado com o CNAE 7319-0/02 ou tributado em 6% no Anexo III através do Fator R.",
  },
  {
    codigo: "7410-2/03",
    codigoLimpo: "7410203",
    slug: "7410-2-03-design-de-produto-e-design-grafico",
    titulo: "Design de produto, design gráfico e UI/UX",
    nomePopular: "Designer Gráfico, Product Designer e UI/UX PJ",
    categoria: "Marketing, Design e Digital",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Design de interfaces digitais (UI/UX), aplicativos e sistemas web",
      "Identidade visual, design gráfico e criação de peças visuais",
      "Desenho industrial e design de produtos",
    ],
    dicaTributaria2026:
      "Product Designers e UI/UX PJs utilizam o Fator R (28% de pró-labore) para reduzir o imposto do Simples Nacional de 15,5% para apenas 6%.",
  },
  {
    codigo: "7410-2/02",
    codigoLimpo: "7410202",
    slug: "7410-2-02-design-de-interiores",
    titulo: "Design de interiores",
    nomePopular: "Designer de Interiores e Decoração de Ambientes PJ",
    categoria: "Marketing, Design e Digital",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Projetos de design de interiores residenciais e comerciais",
      "Ambientação, escolha de mobiliário, iluminação e acabamentos",
      "Consultoria de decoração presencial e online",
    ],
    dicaTributaria2026:
      "Ativando o Fator R (28% de folha/pró-labore), o escritório de design de interiores paga apenas 6% no Anexo III.",
  },
  {
    codigo: "5911-1/99",
    codigoLimpo: "5911199",
    slug: "5911-1-99-atividades-de-producao-cinematografica-de-videos-e-programas-de-tv",
    titulo: "Atividades de produção cinematográfica, de vídeos e de programas de televisão",
    nomePopular: "Produtor de Vídeo, YouTuber, Videomaker e Criador de Conteúdo",
    categoria: "Marketing, Design e Digital",
    anexo: "III",
    fatorR: false,
    permiteMEI: true,
    aliquotaInicialNominal: 0.06,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Produção de vídeos para YouTube, TikTok, Instagram e campanhas publicitárias",
      "Gravação de vídeo-aulas, podcasts e conteúdo audiovisual para marcas",
      "Serviços de videomaker e produtora audiovisual independente",
    ],
    dicaTributaria2026:
      "Excelente CNAE para YouTubers e Videomakers: permite começar como MEI e, ao virar Microempresa (ME), tributa DIRETO no Anexo III (6%) sem precisar de Fator R!",
  },
  {
    codigo: "5912-0/99",
    codigoLimpo: "5912099",
    slug: "5912-0-99-atividades-de-pos-producao-cinematografica-edicao-de-video",
    titulo: "Atividades de pós-produção cinematográfica, de vídeos e de programas de televisão",
    nomePopular: "Editor de Vídeo, Motion Designer e VFX PJ",
    categoria: "Marketing, Design e Digital",
    anexo: "III",
    fatorR: false,
    permiteMEI: true,
    aliquotaInicialNominal: 0.06,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Edição de vídeos para canais do YouTube, Reels, Shorts e lançamentos",
      "Animação gráfica (Motion Design), color grading e finalização",
      "Legendagem e pós-produção audiovisual remota",
    ],
    dicaTributaria2026:
      "Permite MEI e entra diretamente no Anexo III (6% inicial sem Fator R) no Simples Nacional!",
  },

  // ================= CONSULTORIA, GESTÃO, DIREITO E FINANÇAS =================
  {
    codigo: "7020-4/00",
    codigoLimpo: "7020400",
    slug: "7020-4-00-atividades-de-consultoria-em-gestao-empresarial",
    titulo: "Atividades de consultoria em gestão empresarial, exceto consultoria técnica específica",
    nomePopular: "Consultor Empresarial, Financeiro, RH, Produto (PM) e Negócios PJ",
    categoria: "Consultoria e Gestão",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.3,
    atividadesCompreendidas: [
      "Consultoria estratégica, financeira, comercial e de recursos humanos",
      "Atuação como Product Manager (PM), Project Manager ou Agile Coach PJ",
      "Assessoria executiva e reestruturação de processos corporativos",
    ],
    dicaTributaria2026:
      "Um dos CNAEs mais usados por executivos e gestores contratados como PJ. Indispensável ativar o Fator R (28%) para cair do Anexo V (15,5%) para o Anexo III (6%).",
    itemLC116: "17.01 — Assessoria ou consultoria de qualquer natureza",
    issTipico: "2% a 5% conforme município (embutido no DAS no Simples Nacional)",
    naoCompreende: [
      "Consultoria jurídica ou contábil regulamentada por OAB/CRC (CNAEs 6911-7/01 e 6920-6/02)",
      "Consultoria exclusivamente técnica de sistemas de TI (CNAE 6204-0/00)",
    ],
  },
  {
    codigo: "4619-2/00",
    codigoLimpo: "4619200",
    slug: "4619-2-00-representantes-comerciais-e-agentes-do-comercio",
    titulo: "Representantes comerciais e agentes do comércio de mercadorias em geral",
    nomePopular: "Representante Comercial, Executivo de Vendas e SDR/Closer PJ",
    categoria: "Consultoria e Gestão",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Representação comercial autônoma e intermediação de vendas B2B",
      "Comissionamento sobre vendas de produtos industriais e comerciais",
      "Prospecção e fechamento de negócios para empresas representadas",
    ],
    dicaTributaria2026:
      "Com o Fator R (pró-labore de 28%), o Representante Comercial sai da alíquota pesada de 15,5% do Anexo V e passa a pagar a partir de 6% no Anexo III.",
  },
  {
    codigo: "6911-7/01",
    codigoLimpo: "6911701",
    slug: "6911-7-01-servicos-advocaticios",
    titulo: "Serviços advocatícios",
    nomePopular: "Sociedade Individual de Advocacia / Advogado PJ",
    categoria: "Consultoria e Gestão",
    anexo: "IV",
    fatorR: false,
    permiteMEI: false,
    aliquotaInicialNominal: 0.045,
    reducaoIVA2026: 0.3,
    atividadesCompreendidas: [
      "Representação judicial e extrajudicial por advogados inscritos na OAB",
      "Consultoria e assessoria jurídica empresarial, tributária, trabalhista e cível",
      "Elaboração de contratos e pareceres jurídicos",
    ],
    dicaTributaria2026:
      "Advocacia é o único serviço intelectual que começa em 4,5% no Anexo IV do Simples Nacional! Além disso, conquistou redução de 30% na alíquota da Reforma Tributária (CBS/IBS).",
    itemLC116: "17.14 — Advocacia",
    issTipico: "ISS fixo municipal por advogado ou 2%–5% conforme prefeitura e regime",
    naoCompreende: [
      "Atividades comerciais ou intermediação mercantil (vedadas pelo Estatuto da OAB)",
      "Consultoria empresarial genérica sem representação jurídica (CNAE 7020-4/00)",
    ],
  },
  {
    codigo: "6920-6/01",
    codigoLimpo: "6920601",
    slug: "6920-6-01-atividades-de-contabilidade",
    titulo: "Atividades de contabilidade",
    nomePopular: "Escritório de Contabilidade e Contador PJ (CRC)",
    categoria: "Consultoria e Gestão",
    anexo: "III",
    fatorR: false,
    permiteMEI: false,
    aliquotaInicialNominal: 0.06,
    reducaoIVA2026: 0.3,
    atividadesCompreendidas: [
      "Escrituração contábil, fiscal e apuração de impostos empresariais",
      "Abertura, alteração e legalização de empresas (CNPJ)",
      "Processamento de folha de pagamento, pró-labore e obrigações acessórias",
    ],
    dicaTributaria2026:
      "Escritórios de contabilidade são tributados diretamente no Anexo III (6% inicial sem exigir Fator R) e têm redução de 30% na Reforma Tributária.",
  },
  {
    codigo: "6920-6/02",
    codigoLimpo: "6920602",
    slug: "6920-6-02-atividades-de-consultoria-e-auditoria-contabil-e-tributaria",
    titulo: "Atividades de consultoria e auditoria contábil e tributária",
    nomePopular: "Consultor Tributário, Auditor Fiscal e Planejamento Reforma 2026",
    categoria: "Consultoria e Gestão",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.3,
    atividadesCompreendidas: [
      "Planejamento tributário e recuperação de créditos fiscais",
      "Auditoria contábil independente e consultoria para transição CBS/IBS",
      "Perícia contábil judicial e extrajudicial",
    ],
    dicaTributaria2026:
      "Enquadra no Anexo III (6%) mantendo o Fator R em 28% e possui desconto de 30% na alíquota do IVA Dual.",
  },
  {
    codigo: "6821-8/01",
    codigoLimpo: "6821801",
    slug: "6821-8-01-corretagem-na-compra-e-venda-e-avaliacao-de-imoveis",
    titulo: "Corretagem na compra e venda e avaliação de imóveis",
    nomePopular: "Corretor de Imóveis e Imobiliária PJ (CRECI)",
    categoria: "Consultoria e Gestão",
    anexo: "III",
    fatorR: false,
    permiteMEI: false,
    aliquotaInicialNominal: 0.06,
    reducaoIVA2026: 0.3,
    atividadesCompreendidas: [
      "Intermediação e corretagem na compra e venda de imóveis",
      "Avaliação técnica mercadológica de bens imóveis",
      "Recebimento de comissões de incorporadoras e construtoras como PJ",
    ],
    dicaTributaria2026:
      "Corretores de imóveis PJ tributam direto no Anexo III (6% inicial sem precisar de Fator R), reduzindo drasticamente o imposto frente aos 27,5% da pessoa física.",
    itemLC116: "10.05 — Agenciamento, corretagem ou intermediação de bens móveis ou imóveis",
    issTipico: "2% a 5% sobre comissões de intermediação (embutido no DAS no Simples)",
    naoCompreende: [
      "Compra e venda de imóveis próprios (incorporação/holding patrimonial — grupo 6810)",
      "Administração contínua de condomínios e aluguéis sem corretagem (CNAE 6822-6/00)",
    ],
  },
  {
    codigo: "6622-3/00",
    codigoLimpo: "6622300",
    slug: "6622-3-00-corretores-e-agentes-de-seguros-de-planos-de-previdencia-e-saude",
    titulo: "Corretores e agentes de seguros, de planos de previdência complementar e de saúde",
    nomePopular: "Corretora de Seguros, Planos de Saúde e Previdência PJ",
    categoria: "Consultoria e Gestão",
    anexo: "III",
    fatorR: false,
    permiteMEI: false,
    aliquotaInicialNominal: 0.06,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Corretagem de seguros de vida, automóvel, residencial e empresarial",
      "Comercialização de planos de saúde corporativos e odontológicos",
      "Consultoria em previdência privada (SUSEP)",
    ],
    dicaTributaria2026:
      "Corretoras de seguros são tributadas diretamente no Anexo III (6% inicial sem Fator R), um dos melhores enquadramentos do Simples Nacional!",
  },
  {
    codigo: "6619-3/02",
    codigoLimpo: "6619302",
    slug: "6619-3-02-correspondentes-de-instituicoes-financeiras",
    titulo: "Correspondentes de instituições financeiras",
    nomePopular: "Correspondente Bancário, Consórcios, Financiamentos e Crédito PJ",
    categoria: "Consultoria e Gestão",
    anexo: "III",
    fatorR: false,
    permiteMEI: false,
    aliquotaInicialNominal: 0.06,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Intermediação de crédito consignado, financiamento imobiliário e veicular",
      "Comercialização de cotas de consórcio e abertura de contas bancárias",
      "Atuação como correspondente bancário autorizado pelo Banco Central",
    ],
    dicaTributaria2026:
      "Entra diretamente no Anexo III do Simples Nacional (a partir de 6% sem exigir Fator R).",
  },

  // ================= EDUCAÇÃO E TREINAMENTOS =================
  {
    codigo: "8599-6/04",
    codigoLimpo: "8599604",
    slug: "8599-6-04-treinamento-em-desenvolvimento-profissional-e-gerencial",
    titulo: "Treinamento em desenvolvimento profissional e gerencial",
    nomePopular: "Infoprodutor, Cursos Online, Mentoria e Palestrante PJ",
    categoria: "Educação e Treinamentos",
    anexo: "III",
    fatorR: false,
    permiteMEI: true,
    aliquotaInicialNominal: 0.06,
    reducaoIVA2026: 0.6,
    atividadesCompreendidas: [
      "Venda de cursos online, treinamentos livres e mentorias profissionais",
      "Palestras, workshops corporativos e capacitação gerencial",
      "Produção e comercialização de aulas gravadas ou ao vivo (Hotmart, Kiwify, Eduzz)",
    ],
    dicaTributaria2026:
      "Excelente CNAE: permite ser MEI e, como Microempresa no Simples Nacional, entra direto no Anexo III (6%) sem exigir Fator R!",
  },
  {
    codigo: "8593-7/00",
    codigoLimpo: "8593700",
    slug: "8593-7-00-ensino-de-idiomas",
    titulo: "Ensino de idiomas",
    nomePopular: "Professor de Inglês / Idiomas Particular e Escola Online PJ",
    categoria: "Educação e Treinamentos",
    anexo: "III",
    fatorR: false,
    permiteMEI: true,
    aliquotaInicialNominal: 0.06,
    reducaoIVA2026: 0.6,
    atividadesCompreendidas: [
      "Aulas particulares ou em grupo de inglês, espanhol e outros idiomas",
      "Cursos de conversação e preparatórios para certificações internacionais",
      "Ensino de idiomas online ou in-company para empresas",
    ],
    dicaTributaria2026:
      "Permite começar como MEI e, no Simples Nacional, entra direto no Anexo III (6% inicial sem Fator R), além de ter redução de 60% na Reforma Tributária.",
  },
  {
    codigo: "8591-1/00",
    codigoLimpo: "8591100",
    slug: "8591-1-00-ensino-de-esportes-personal-trainer",
    titulo: "Ensino de esportes e condicionamento físico",
    nomePopular: "Personal Trainer, Assessoria Esportiva e Corrida PJ",
    categoria: "Educação e Treinamentos",
    anexo: "V",
    fatorR: true,
    permiteMEI: false,
    aliquotaInicialNominal: 0.155,
    reducaoIVA2026: 0.6,
    atividadesCompreendidas: [
      "Consultoria de treinamento físico personalizado (Personal Trainer presencial e online)",
      "Assessoria esportiva de corrida, triathlon, ciclismo e artes marciais",
      "Instrução esportiva para condomínios, clubes e academias",
    ],
    dicaTributaria2026:
      "Com acompanhamento contábil para personal trainer ativando o Fator R (28% de pró-labore/folha), o imposto no Simples Nacional sai do Anexo V (15,5%) e cai para a tabela do Anexo III a partir de 6%.",
    itemLC116: "6.04 — Ginástica, dança, esportes, natação, artes marciais e demais atividades físicas",
    issTipico: "2% a 5% conforme município (embutido no DAS no Simples Nacional)",
    naoCompreende: [
      "Fisioterapia, pilates clínico e reabilitação (CNAE 8650-0/04 — exige CREFITO)",
      "Prescrição dietética e planos alimentares clínicos (CNAE 8650-0/02 — privativo CRN)",
    ],
  },

  // ================= SERVIÇOS ADMINISTRATIVOS E APOIO =================
  {
    codigo: "8211-3/00",
    codigoLimpo: "8211300",
    slug: "8211-3-00-servicos-combinados-de-escritorio-e-apoio-administrativo",
    titulo: "Serviços combinados de escritório e apoio administrativo",
    nomePopular: "Assistente Administrativo, Backoffice, BPO Financeiro e Atendimento PJ",
    categoria: "Serviços Administrativos",
    anexo: "III",
    fatorR: false,
    permiteMEI: true,
    aliquotaInicialNominal: 0.06,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Apoio administrativo remoto, secretariado executivo e assistente virtual",
      "Terceirização de rotinas administrativas e operacionais de escritório",
      "Organização de documentos, faturamento e atendimento ao cliente",
    ],
    dicaTributaria2026:
      "Código amplamente utilizado por prestadores de apoio administrativo e BPO: aceita inscrição como MEI (até R$ 81.000/ano) e, como Microempresa no Simples Nacional, entra direto no Anexo III (6%) sem necessidade de Fator R.",
    itemLC116: "17.02 — Datilografia, digitação, secretaria, expedição e apoio administrativo",
    issTipico: "2% a 5% no Simples Nacional (ou ISS fixo de R$ 5,00/mês no DAS-MEI)",
    naoCompreende: [
      "Escrituração contábil/fiscal privativa de contador com CRC (CNAE 6920-6/01)",
      "Consultoria estratégica de gestão empresarial (CNAE 7020-4/00 — Anexo V/Fator R)",
    ],
  },
  {
    codigo: "8219-9/99",
    codigoLimpo: "8219999",
    slug: "8219-9-99-preparacao-de-documentos-e-servicos-especializados-de-apoio-administrativo",
    titulo: "Preparação de documentos e serviços especializados de apoio administrativo",
    nomePopular: "Digitador, Revisão de Textos, Gestão de Contratos e Suporte Operacional",
    categoria: "Serviços Administrativos",
    anexo: "III",
    fatorR: false,
    permiteMEI: true,
    aliquotaInicialNominal: 0.06,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Digitação, formatação e preparação de relatórios e documentos empresariais",
      "Revisão textual e suporte operacional remoto",
      "Preenchimento de cadastros, licitações e planilhas de controle",
    ],
    dicaTributaria2026:
      "Permite MEI e tributa diretamente no Anexo III (6% inicial sem Fator R) no Simples Nacional.",
  },
  {
    codigo: "9602-5/02",
    codigoLimpo: "9602502",
    slug: "9602-5-02-atividades-de-estetica-e-outros-servicos-de-cuidados-com-a-beleza",
    titulo: "Atividades de estética e outros serviços de cuidados com a beleza",
    nomePopular: "Esteticista, Clínica de Estética, Depilação a Laser e Harmonização PJ",
    categoria: "Serviços Administrativos",
    anexo: "III",
    fatorR: false,
    permiteMEI: true,
    aliquotaInicialNominal: 0.06,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Procedimentos estéticos faciais e corporais, limpeza de pele e drenagem",
      "Depilação, design de sobrancelhas e micropigmentação",
      "Atuação em clínicas de estética avançada e bem-estar",
    ],
    dicaTributaria2026:
      "Esteticistas autônomas podem atuar como MEI (observado o teto de R$ 81.000/ano) e, como Microempresa, o CNAE 9602-5/02 tributa diretamente no Anexo III (6% inicial) sem exigir Fator R.",
  },

  // ================= COMÉRCIO E E-COMMERCE =================
  {
    codigo: "4789-0/99",
    codigoLimpo: "4789099",
    slug: "4789-0-99-comercio-varejista-de-outros-produtos-ecommerce-mercadolivre-shopee",
    titulo: "Comércio varejista de outros produtos não especificados anteriormente",
    nomePopular: "E-commerce, Mercado Livre, Shopee, Amazon e Dropshipping",
    categoria: "Comércio e E-commerce",
    anexo: "I",
    fatorR: false,
    permiteMEI: true,
    aliquotaInicialNominal: 0.04,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Venda de mercadorias variadas em marketplaces (Mercado Livre, Shopee, Amazon)",
      "Lojas virtuais próprias (Shopify, Nuvemshop, WooCommerce)",
      "Comércio varejista multicanal de produtos diversos",
    ],
    dicaTributaria2026:
      "Tributado pelo Anexo I do Simples Nacional, começando em apenas 4% de imposto sobre o faturamento bruto!",
    itemLC116: "Comércio (não se aplica LC 116 — operação sujeita a NF-e e ICMS estadual)",
    issTipico: "Sem ISS (venda de mercadorias recolhe ICMS estadual via DAS ou ICMS-ST)",
    naoCompreende: [
      "Intermediação por comissão sem estoque/venda própria (marketplace ou representação — CNAE 7490-1/04 ou 4619-2/00)",
      "Prestação de serviços digitais ou assinaturas de software (grupo 6201/6203)",
    ],
  },
  {
    codigo: "4751-2/01",
    codigoLimpo: "4751201",
    slug: "4751-2-01-comercio-varejista-especializado-de-equipamentos-e-suprimentos-de-informatica",
    titulo: "Comércio varejista especializado de equipamentos e suprimentos de informática",
    nomePopular: "Loja de Informática, Hardware, Notebooks e Periféricos Gamer",
    categoria: "Comércio e E-commerce",
    anexo: "I",
    fatorR: false,
    permiteMEI: true,
    aliquotaInicialNominal: 0.04,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Venda de computadores, notebooks, placas de vídeo, monitores e acessórios",
      "E-commerce especializado em produtos de tecnologia e informática",
      "Revenda de equipamentos para escritórios e gamers",
    ],
    dicaTributaria2026:
      "Permite MEI e, no Simples Nacional, entra no Anexo I com alíquota inicial de apenas 4% (atenção aos itens com ICMS-ST que reduzem ainda mais o DAS!).",
  },
  {
    codigo: "4781-4/00",
    codigoLimpo: "4781400",
    slug: "4781-4-00-comercio-varejista-de-artigos-do-vestuario-e-acessorios",
    titulo: "Comércio varejista de artigos do vestuário e acessórios",
    nomePopular: "Loja de Roupas, Moda Feminina/Masculina e E-commerce de Moda",
    categoria: "Comércio e E-commerce",
    anexo: "I",
    fatorR: false,
    permiteMEI: true,
    aliquotaInicialNominal: 0.04,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Comércio de roupas, confecções e acessórios em loja física, Instagram ou site próprio",
      "Venda de moda fitness, praia, infantil e casual em marketplaces",
      "Boutiques e multimarcas de vestuário",
    ],
    dicaTributaria2026:
      "Aceita MEI e inicia em apenas 4% no Anexo I do Simples Nacional.",
  },
  {
    codigo: "5620-1/04",
    codigoLimpo: "5620104",
    slug: "5620-1-04-fornecimento-de-alimentos-preparados-preponderantemente-para-consumo-domiciliar",
    titulo: "Fornecimento de alimentos preparados preponderantemente para consumo domiciliar",
    nomePopular: "Delivery de Comida (iFood / Rappi), Dark Kitchen e Marmitaria Fit",
    categoria: "Comércio e E-commerce",
    anexo: "I",
    fatorR: false,
    permiteMEI: true,
    aliquotaInicialNominal: 0.04,
    reducaoIVA2026: 0.0,
    atividadesCompreendidas: [
      "Restaurantes focados em entrega (Delivery via iFood, Rappi e cardápio digital)",
      "Produção e venda de marmitas fitness, congelados, doces e confeitaria",
      "Operação de Dark Kitchens",
    ],
    dicaTributaria2026:
      "Aceita MEI para quem está começando em casa e tributa a partir de 4% no Anexo I do Simples Nacional!",
    itemLC116: "Fornecimento de alimentação (operação comercial NF-e / NFC-e sujeita ao ICMS)",
    issTipico: "Sem ISS na venda de alimentos preparados para delivery (tributação Anexo I / ICMS)",
    naoCompreende: [
      "Buffet com organização integral de eventos e equipe no local (CNAE 5620-1/02)",
      "Restaurante com consumo presencial em salão como atividade principal (CNAE 5611-2/01)",
    ],
  },
];

export interface CNAEFiscalComplemento {
  itemLC116: string;
  issTipico: string;
  naoCompreende: string[];
}

export function getCNAEFiscalComplemento(
  cnae: CNAEItem
): CNAEFiscalComplemento {
  if (cnae.itemLC116 && cnae.issTipico && cnae.naoCompreende?.length) {
    return {
      itemLC116: cnae.itemLC116,
      issTipico: cnae.issTipico,
      naoCompreende: cnae.naoCompreende,
    };
  }

  if (cnae.anexo === "I") {
    return {
      itemLC116:
        cnae.itemLC116 ||
        "Operação comercial / fornecimento de mercadorias (NF-e / NFC-e — fora da Lista de Serviços LC 116)",
      issTipico:
        cnae.issTipico ||
        "Sem ISS (incide ICMS estadual integrado no DAS do Anexo I ou substituição tributária)",
      naoCompreende: cnae.naoCompreende ?? [
        "Prestação de serviços puros com emissão exclusiva de NFS-e (Anexos III, IV ou V)",
        "Comércio atacadista em grande escala ou industrialização própria (Anexo II)",
      ],
    };
  }

  const defaultsByCategory: Record<string, string> = {
    "Tecnologia e TI":
      "1.01 a 1.07 — Serviços de informática e congêneres (Lista LC 116/2003)",
    "Saúde e Medicina":
      "4.01 a 4.16 — Serviços de saúde, assistência médica e congêneres (LC 116/2003)",
    "Engenharia e Arquitetura":
      "7.01 a 7.05 — Serviços relativos à engenharia, arquitetura e construção civil (LC 116/2003)",
    "Marketing, Design e Digital":
      "17.06 / 13.02 / 23.01 — Publicidade, fotografia/vídeo e programação visual (LC 116/2003)",
    "Consultoria e Gestão":
      "17.01 / 17.14 / 17.19 — Assessoria, consultoria, contabilidade e representação (LC 116/2003)",
    "Educação e Treinamentos":
      "8.02 — Instrução, treinamento, orientação pedagógica e ensino de esportes/idiomas (LC 116/2003)",
    "Serviços Administrativos":
      "17.02 / 6.02 — Apoio administrativo, digitação e cuidados pessoais/estética (LC 116/2003)",
  };

  return {
    itemLC116:
      cnae.itemLC116 ||
      defaultsByCategory[cnae.categoria] ||
      "Prestação de serviços sujeita à Lista anexa à LC 116/2003",
    issTipico:
      cnae.issTipico ||
      (cnae.permiteMEI
        ? "2% a 5% conforme município no Simples Nacional (ou ISS fixo de R$ 5,00/mês no MEI)"
        : "2% a 5% conforme município (recolhido dentro da guia DAS até R$ 3,6 milhões/ano)"),
    naoCompreende: cnae.naoCompreende ?? [
      "Venda avulsa de mercadorias ou equipamentos sem vinculação ao serviço (exige CNAE comercial Anexo I)",
      "Atividades privativas de outro conselho profissional não incluídas no objeto social da empresa",
    ],
  };
}

export function getCNAEBySlug(slug: string): CNAEItem | undefined {
  return CNAES_DATA.find((c) => c.slug === slug || c.codigoLimpo === slug);
}
