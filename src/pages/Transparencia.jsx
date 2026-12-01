import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  Building2,
  Scale,
  Users,
  FileText,
  Landmark,
  CheckCircle2,
  Copy,
  Check,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ArrowRight,
  Lock,
  BookOpen,
} from 'lucide-react'
import Footer from '../components/Footer'
import './Transparencia.css'

/**
 * ============================================================
 * DADOS OFICIAIS EXTRAÍDOS DO ESTATUTO SOCIAL REGISTRADO
 * Fonte: 1ª Alteração do Estatuto Social - 2º RTD/RCPJ São Luís/MA
 * Registro nº 3.844 (averbado ao nº 1614/26/12/2023) - 24/04/2026
 * ============================================================
 */
const DADOS_INSTITUCIONAIS = [
  {
    label: 'Razão Social',
    value: 'Associação Coletivo Mulheres Negras da Periferia',
  },
  {
    label: 'CNPJ',
    value: '53.575.281/0001-77',
    copyable: true,
  },
  {
    label: 'Natureza Jurídica',
    value: 'Entidade jurídica de direito privado, sem fins lucrativos, de duração indeterminada',
  },
  {
    label: 'Fundação Estatutária',
    value: '10 de abril de 2022 (Art. 1º do Estatuto Social)',
  },
  {
    label: 'Sede e Foro (Estatuto)',
    value: 'Avenida José Sarney, nº 1, bairro Bom Jesus, CEP 65042-857, São Luís - MA',
  },
  {
    label: 'Registro Cartorial',
    value: '2º RTD/RCPJ de São Luís/MA • Registro nº 3.844 (averbado ao nº 1614/26/12/2023) em 24/04/2026',
  },
  {
    label: 'Exercício Social',
    value: '1º de janeiro a 31 de dezembro de cada ano civil (Art. 42º)',
  },
  {
    label: 'Enquadramento Legal',
    value: 'Alinhado à Lei nº 13.019/2014 (MROSC), Lei nº 9.790/1999 e Normas Brasileiras de Contabilidade',
  },
]

const CNAES_ESTATUTO = [
  { codigo: '94.30-8/00', descricao: 'Atividades de associações de defesa de direitos sociais' },
  { codigo: '94.99-5/00', descricao: 'Atividades associativas não especificadas anteriormente' },
  { codigo: '94.93-6/00', descricao: 'Atividades de organizações associativas ligadas à cultura e à arte' },
  { codigo: '85.99-6/04', descricao: 'Treinamento em desenvolvimento profissional e gerencial' },
  { codigo: '85.99-6/99', descricao: 'Outras atividades de ensino não especificadas anteriormente' },
  { codigo: '85.41-4/00', descricao: 'Educação profissional de nível técnico' },
  { codigo: '85.99-6/03', descricao: 'Treinamento em informática' },
  { codigo: '85.11-2/00', descricao: 'Educação infantil - creche' },
  { codigo: '85.12-1/00', descricao: 'Educação infantil - pré-escola' },
  { codigo: '85.91-1/00', descricao: 'Ensino de esportes' },
  { codigo: '85.92-9/99', descricao: 'Ensino de arte e cultura não especificado anteriormente' },
  { codigo: '82.30-0/01', descricao: 'Serviços de organização de feiras, congressos, exposições e festas' },
]

const ORGAOS_GOVERNANCA = [
  {
    num: '01',
    nome: 'Assembleia Geral',
    artigos: 'Arts. 13º a 18º',
    papel: 'Órgão soberano de deliberação',
    resumo:
      'Composta por todas as pessoas associadas em pleno exercício de seus direitos. Reúne-se ordinariamente ao menos uma vez ao ano para eleger dirigentes, aprovar relatório anual de atividades, balanço patrimonial, demonstrações contábeis, orçamento e plano de ação.',
    destaques: [
      'Quórum de 50% em 1ª chamada; deliberações estruturais exigem 2/3 dos votos',
      'Eleições democráticas organizadas por Comissão Eleitoral independente e voto secreto (Art. 36º)',
      'Autorização obrigatória para operações patrimoniais acima de R$ 50.000,00 (Art. 15º, IX)',
    ],
  },
  {
    num: '02',
    nome: 'Conselho Diretor',
    artigos: 'Arts. 19º a 27º',
    papel: 'Gestão administrativa e execução estatutária',
    resumo:
      'Composto por 3 integrantes eleitos pela Assembleia Geral para mandato de 4 anos (permitida reeleição): Diretora-Presidente, Vice-Presidente e Coordenação Administrativo-Financeira. Reúne-se ordinariamente no mínimo a cada 3 meses.',
    destaques: [
      'Diretora-Presidente signatária do Estatuto vigente: Flávia Letícia Vieira dos Santos',
      'Vedada acumulação de cargos com o Conselho Fiscal (Art. 19º, § 2º)',
      'Representação legal e movimentação bancária sempre em dupla assinatura (Art. 25º)',
    ],
  },
  {
    num: '03',
    nome: 'Conselho Fiscal',
    artigos: 'Arts. 28º a 31º',
    papel: 'Fiscalização econômica, financeira e contábil',
    resumo:
      'Composto por até 3 integrantes de idoneidade reconhecida, eleitos pela Assembleia Geral para mandato de 4 anos, sem vínculo com o Conselho Diretor e sem qualquer remuneração (Art. 31º). Reúne-se no mínimo a cada 3 meses.',
    destaques: [
      'Audita demonstrações contábeis segundo as Normas Brasileiras de Contabilidade',
      'Emite pareceres obrigatórios sobre balanço, orçamento e plano de ação anual',
      'Pode convocar Assembleia Geral em casos de urgência ou recomendar auditoria independente',
    ],
  },
]

const SALVAGUARDAS_INTEGRIDADE = [
  {
    id: 'dupla-assinatura',
    icon: Lock,
    titulo: 'Controle Bancário Conjunto',
    artigo: 'Art. 25º e Parágrafo Único',
    texto:
      'A representação legal e a movimentação das contas bancárias exigem obrigatoriamente validação conjunta de dois representantes. No ambiente digital, é expressamente vedado o compartilhamento de senhas ou dispositivos de segurança.',
  },
  {
    id: 'conflito-interesses',
    icon: Scale,
    titulo: 'Conflito de Interesses & Parentesco',
    artigo: 'Art. 11º, §§ 1º a 4º',
    texto:
      'Integrantes com interesse direto ou indireto - inclusive contratação envolvendo cônjuge, companheiro ou parentes até o 3º grau - devem declarar impedimento imediatamente e abster-se da discussão e do voto.',
  },
  {
    id: 'reversao-integral',
    icon: Landmark,
    titulo: 'Reversão Integral ao Objeto Social',
    artigo: 'Arts. 11º, II, 39º e 40º',
    texto:
      'É vedada qualquer distribuição de lucros, dividendos, bonificações ou parcela do patrimônio. 100% dos recursos são aplicados na manutenção da missão social, e eventual patrimônio remanescente em dissolução vai a outra entidade sem fins lucrativos qualificada.',
  },
  {
    id: 'apartidarismo',
    icon: ShieldCheck,
    titulo: 'Apartidarismo & Atendimento Gratuito',
    artigo: 'Arts. 1º, § 2º e 2º, § 6º',
    texto:
      'Os serviços são gratuitos e permanentes, sem discriminação de qualquer natureza, com distinções apenas afirmativas previstas em lei. É terminantemente vedada a participação em campanhas político-partidárias ou eleitorais.',
  },
]

const CATEGORIAS_DOCS = [
  'TODOS',
  'ESTATUTO & REGISTRO',
  'PARCERIAS & PLANOS',
  'PRESTAÇÃO DE CONTAS',
  'CONTÁBIL & BALANÇO',
]

/**
 * Estrutura de Transparência Ativa conforme Art. 41º, § 1º do Estatuto Social
 * (retenção obrigatória mínima de 10 anos no sítio eletrônico oficial).
 * Novos arquivos PDF podem ser vinculados diretamente na propriedade `pdfUrl`.
 */
const DOCUMENTOS_TRANSPARENCIA = [
  {
    id: 'doc-estatuto-2026',
    categoria: 'ESTATUTO & REGISTRO',
    ano: '2026',
    titulo: '1ª Alteração do Estatuto Social Registrado',
    descricao:
      'Texto consolidado em 6 capítulos e 45 artigos, assinado em 22/04/2026 e registrado sob nº 3.844 no 2º RTD/RCPJ de São Luís/MA em 24/04/2026 (averbado ao nº 1614/26/12/2023).',
    baseLegal: 'Registro nº 3.844 • 2º RTD/RCPJ',
    status: 'Vigente • Registrado em Cartório',
    pdfUrl: null,
    externalUrl: 'https://selo.tjma.jus.br',
    externalLabel: 'Consultar selos no TJMA',
  },
  {
    id: 'doc-parcerias',
    categoria: 'PARCERIAS & PLANOS',
    ano: '2025/26',
    titulo: 'Relação de Parcerias Celebradas e Planos de Trabalho Aprovados',
    descricao:
      'Registro público de termos de fomento, termos de colaboração, acordos de cooperação e parcerias privadas celebradas para execução dos projetos no Coroadinho, mantido pelo prazo mínimo de 10 anos após o encerramento de cada ajuste.',
    baseLegal: 'Art. 41º, § 1º • Lei nº 13.019/2014',
    status: 'Atualização Contínua • Solicitação Aberta',
    pdfUrl: null,
  },
  {
    id: 'doc-prestacao-contas',
    categoria: 'PRESTAÇÃO DE CONTAS',
    ano: '2025/26',
    titulo: 'Valores Recebidos e Prestações de Contas',
    descricao:
      'Demonstrativo dos recursos públicos e privados recebidos e suas respectivas prestações de contas, elaborados com foco em resultados, economicidade, publicidade e parecer do Conselho Fiscal.',
    baseLegal: 'Art. 41º, Caput e § 1º',
    status: 'Acompanhamento Contínuo • Retenção 10 Anos',
    pdfUrl: null,
  },
  {
    id: 'doc-balanco-dre',
    categoria: 'CONTÁBIL & BALANÇO',
    ano: '2025/26',
    titulo: 'Balanço Patrimonial e Demonstração do Resultado do Exercício (DRE)',
    descricao:
      'Demonstrações contábeis anuais referentes ao exercício social (1º de janeiro a 31 de dezembro), elaboradas segundo as Normas Brasileiras de Contabilidade e submetidas ao Conselho Fiscal e à Assembleia Geral.',
    baseLegal: 'Arts. 14º, II, 41º, § 1º e 42º',
    status: 'Exercício Anual • Aprovação em Assembleia',
    pdfUrl: null,
  },
  {
    id: 'doc-auditoria-externa',
    categoria: 'CONTÁBIL & BALANÇO',
    ano: 'Vigente',
    titulo: 'Critério Estatutário de Auditoria Externa Independente',
    descricao:
      'Compromisso obrigatório de contratação de auditores independentes registrados na CVM sempre que a receita bruta anual superar o limite da LC nº 123/2006 (atualmente R$ 4.800.000,00) ou quando exigido em parceria.',
    baseLegal: 'Art. 41º, § 2º • LC nº 123/2006',
    status: 'Norma Estatutária Vigente',
    pdfUrl: null,
  },
  {
    id: 'doc-governanca-atas',
    categoria: 'ESTATUTO & REGISTRO',
    ano: '2026',
    titulo: 'Composição dos Órgãos de Governança e Registro de Atas',
    descricao:
      'Atas de Assembleia Geral, eleições por voto secreto e composição vigente do Conselho Diretor e Conselho Fiscal, lavradas e devidamente registradas em cartório.',
    baseLegal: 'Arts. 18º, § 3º, 19º e 28º',
    status: 'Disponível mediante consulta pública',
    pdfUrl: null,
  },
]

const CAPITULOS_ESTATUTO = [
  {
    id: 'cap-1',
    numero: 'Capítulo I',
    titulo: 'Denominação, Sede, Duração, Objetivos e Outras Disposições',
    artigos: 'Arts. 1º a 3º',
    itens: [
      'Institui a Associação Coletivo Mulheres Negras da Periferia (CNPJ 53.575.281/0001-77), sem fins lucrativos, fundada em 10/04/2022, com sede em São Luís/MA e autonomia administrativa e financeira.',
      'Garante serviços gratuitos e permanentes voltados à assistência social, educação, cultura, profissionalização, pesquisa, incidência em políticas públicas e defesa de direitos.',
      'Estabelece os princípios da legalidade, impessoalidade, moralidade, publicidade, economicidade e eficiência, prevendo apenas distinções afirmativas legais e vedando atuação político-partidária ou eleitoral.',
    ],
  },
  {
    id: 'cap-2',
    numero: 'Capítulo II',
    titulo: 'Associados - Categorias, Admissão, Direitos e Deveres',
    artigos: 'Arts. 4º a 9º',
    itens: [
      'Quadro associativo ilimitado em duas categorias: Associados Fundadores e Associados Efetivos, compostos por mulheres autodeclaradas pretas ou pardas, mulheres trans ou pessoas LGBTQIAPN+ residentes em favelas ou periferias, maiores de idade.',
      'Associados não respondem subsidiária ou solidariamente pelas obrigações sociais (salvo dolo ou culpa) e não percebem parcela do patrimônio ou receitas a qualquer título.',
      'Assegura acesso integral ao Estatuto e normas internas, direito a voz, voto, candidatura, convocação de Assembleia (por 1/5 dos associados) e ampla defesa com contraditório em procedimentos disciplinares.',
    ],
  },
  {
    id: 'cap-3',
    numero: 'Capítulo III',
    titulo: 'Órgãos de Governança, Conflito de Interesses e Eleições',
    artigos: 'Arts. 10º a 36º',
    itens: [
      'Define três órgãos: Assembleia Geral (soberana), Conselho Diretor (3 integrantes, mandato de 4 anos) e Conselho Fiscal (até 3 integrantes, mandato de 4 anos, não remunerados e sem acumulação de cargo).',
      'Institui regras rígidas de moralidade, proibição de vantagens pessoais, impedimento por conflito de interesses e parentesco até 3º grau, além de movimentação bancária conjunta obrigatória sem compartilhamento de senhas.',
      'Estabelece eleições periódicas organizadas por Comissão Eleitoral independente, edital com 60 dias de antecedência, organização por chapas e votação secreta.',
    ],
  },
  {
    id: 'cap-4',
    numero: 'Capítulo IV',
    titulo: 'Patrimônio e Fonte de Recursos',
    artigos: 'Arts. 37º a 40º',
    itens: [
      'Lista todas as fontes lícitas de financiamento: doações, legados, subvenções e auxílios governamentais, contribuições, campanhas, eventos, prestação de serviços e comercialização revertida integralmente à finalidade social.',
      'Autoriza o Conselho Diretor a recusar recursos que imponham encargos indevidos ou contrariem o objeto social ou a legislação.',
      'Determina aplicação integral de bens e receitas no território nacional e destinação do patrimônio remanescente, em caso de dissolução, a entidade sem fins lucrativos qualificada pelas Leis nº 9.790/1999 e nº 13.019/2014.',
    ],
  },
  {
    id: 'cap-5',
    numero: 'Capítulo V',
    titulo: 'Prestação de Contas, Transparência Ativa e Auditoria',
    artigos: 'Art. 41º',
    itens: [
      'Submete toda a prestação de contas aos Princípios Fundamentais e às Normas Brasileiras de Contabilidade, com foco prioritário em resultados e publicidade na aplicação de recursos públicos e privados.',
      'Determina Transparência Ativa no site oficial por no mínimo 10 (dez) anos após o encerramento de cada ajuste: relação de parcerias, planos de trabalho, valores recebidos, prestações de contas, Balanço Patrimonial e DRE.',
      'Torna obrigatória auditoria externa independente registrada na CVM quando a receita bruta anual exceder o teto da LC nº 123/2006 (atualmente R$ 4.800.000,00) ou conforme exigido em parcerias.',
    ],
  },
  {
    id: 'cap-6',
    numero: 'Capítulo VI',
    titulo: 'Das Disposições Gerais e Registro Oficial',
    artigos: 'Arts. 42º a 45º',
    itens: [
      'Fixa o exercício social de 1º de janeiro a 31 de dezembro, com encaminhamento anual das demonstrações contábeis, relatório de atividades, orçamento e parecer fiscal à Assembleia Geral.',
      'Regula a dissolução por deliberação qualificada (2/3) da Assembleia Geral e estabelece a irrevogabilidade das doações e contribuições voluntárias.',
      'Documento assinado em São Luís/MA em 22/04/2026 pela Diretora-Presidente Flávia Letícia Vieira dos Santos e pelo advogado Erik Emanoel Silva Moraes (OAB/MA 19356), registrado no 2º RTD/RCPJ sob nº 3.844 em 24/04/2026.',
    ],
  },
]

/**
 * Página Institucional: Portal da Transparência (/transparencia)
 * Associação Coletivo Mulheres Negras da Periferia - Casa das Pretas
 */
export default function Transparencia() {
  const [categoriaAtiva, setCategoriaAtiva] = useState('TODOS')
  const [openChapterId, setOpenChapterId] = useState('cap-5')
  const [showCnaes, setShowCnaes] = useState(false)
  const [cnpjCopied, setCnpjCopied] = useState(false)

  useEffect(() => {
    document.title = 'Portal da Transparência • Coletivo Mulheres Negras da Periferia'
  }, [])

  const docsFiltrados =
    categoriaAtiva === 'TODOS'
      ? DOCUMENTOS_TRANSPARENCIA
      : DOCUMENTOS_TRANSPARENCIA.filter((doc) => doc.categoria === categoriaAtiva)

  const handleCopyCnpj = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText('53.575.281/0001-77').then(() => {
        setCnpjCopied(true)
        setTimeout(() => setCnpjCopied(false), 2200)
      }).catch(() => {})
    }
  }

  const handleScrollToContacts = (e) => {
    e.preventDefault()
    const target = document.getElementById('contatos-transparencia')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="cmn-page-transparencia">
      {/* ============================================================
          1. HERO EDITORIAL - PORTAL DA TRANSPARÊNCIA
          ============================================================ */}
      <section className="cmn-transp-hero" aria-label="Apresentação do Portal da Transparência">
        <div className="cmn-transp-hero__bg-accent" aria-hidden="true" />
        <div className="cmn-institutional-container">
          <div className="cmn-transp-hero__content">
            <div className="cmn-transp-hero__eyebrow">
              <ShieldCheck size={15} className="cmn-transp-hero__eyebrow-icon" aria-hidden="true" />
              <span>PORTAL DA TRANSPARÊNCIA 〰</span>
            </div>

            <h1 className="cmn-transp-hero__title">
              Clareza, ética e<br />
              <span className="cmn-transp-hero__title-highlight">prestação de contas.</span>
            </h1>

            <p className="cmn-transp-hero__desc">
              Compromisso público da Associação Coletivo Mulheres Negras da Periferia com a
              transparência ativa, a governança democrática e a integridade na gestão de recursos
              públicos e privados, em conformidade com o Estatuto Social (Art. 41º), a Lei nº
              13.019/2014 (MROSC) e a Lei nº 9.790/1999.
            </p>

            {/* Meta Verificável de Registro */}
            <div className="cmn-transp-hero__meta">
              <span className="cmn-transp-hero__meta-pill">CNPJ 53.575.281/0001-77</span>
              <span className="cmn-transp-hero__meta-dot" aria-hidden="true">•</span>
              <span>REGISTRO Nº 3.844 - 2º RTD/RCPJ SÃO LUÍS/MA</span>
              <span className="cmn-transp-hero__meta-dot" aria-hidden="true">•</span>
              <span>ESTATUTO ATUALIZADO EM ABRIL/2026</span>
            </div>

            <div className="cmn-transp-hero__graphic" aria-hidden="true">
              <span className="cmn-transp-hero__graphic-dot" />
              <span className="cmn-transp-hero__graphic-line" />
              <span className="cmn-transp-hero__graphic-dot cmn-transp-hero__graphic-dot--orange" />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. IDENTIFICAÇÃO JURÍDICA & REGISTRO OFICIAL
          ============================================================ */}
      <section className="cmn-transp-identificacao" aria-label="Identificação Jurídica da Associação">
        <div className="cmn-institutional-container">
          <div className="cmn-transp-header-block">
            <span className="cmn-transp-section-badge">IDENTIFICAÇÃO INSTITUCIONAL</span>
            <h2 className="cmn-transp-section-title">
              Dados jurídicos e<br />registro oficial.
            </h2>
            <p className="cmn-transp-section-subtitle">
              Informações oficiais extraídas da 1ª Alteração do Estatuto Social registrada no 2º
              Ofício de Registro de Títulos e Documentos e Civil de Pessoas Jurídicas de São Luís - MA.
            </p>
          </div>

          <div className="cmn-transp-info-grid">
            {DADOS_INSTITUCIONAIS.map((item) => (
              <div key={item.label} className="cmn-transp-info-card">
                <span className="cmn-transp-info-card__label">{item.label}</span>
                <div className="cmn-transp-info-card__value-row">
                  <p className="cmn-transp-info-card__value">{item.value}</p>
                  {item.copyable && (
                    <button
                      type="button"
                      className="cmn-transp-copy-btn"
                      onClick={handleCopyCnpj}
                      aria-label="Copiar CNPJ da Associação"
                      title="Copiar CNPJ"
                    >
                      {cnpjCopied ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Bloco Objeto Social + CNAEs Estatutários (expansível) */}
          <div className="cmn-transp-objeto-box">
            <div className="cmn-transp-objeto-box__top">
              <div className="cmn-transp-objeto-box__icon" aria-hidden="true">
                <Building2 size={20} />
              </div>
              <div className="cmn-transp-objeto-box__content">
                <span className="cmn-transp-objeto-box__tag">OBJETO SOCIAL • ARTIGO 2º</span>
                <p className="cmn-transp-objeto-box__text">
                  “A Associação tem como objeto social a promoção gratuita da assistência social, da
                  educação e da cultura, visando o aprimoramento da qualidade de vida e os direitos
                  das mulheres negras das periferias e favelas, bem como seu empoderamento no âmbito
                  individual, coletivo, político e econômico.”
                </p>
              </div>
            </div>

            <div className="cmn-transp-cnae-drawer">
              <button
                type="button"
                className="cmn-transp-cnae-toggle"
                onClick={() => setShowCnaes((prev) => !prev)}
                aria-expanded={showCnaes}
                aria-controls="cmn-cnaes-list"
              >
                <span>Ver atividades e 12 códigos CNAE previstos no Estatuto (Art. 2º, § 1º)</span>
                <ChevronDown
                  size={16}
                  className={`cmn-transp-chevron${showCnaes ? ' cmn-transp-chevron--open' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {showCnaes && (
                <ul id="cmn-cnaes-list" className="cmn-transp-cnae-grid">
                  {CNAES_ESTATUTO.map((cnae) => (
                    <li key={cnae.codigo} className="cmn-transp-cnae-item">
                      <span className="cmn-transp-cnae-code">{cnae.codigo}</span>
                      <span className="cmn-transp-cnae-desc">{cnae.descricao}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. GOVERNANÇA DEMOCRÁTICA & INTEGRIDADE (CAP. III)
          ============================================================ */}
      <section className="cmn-transp-governanca" aria-label="Governança Democrática e Controles Internos">
        <div className="cmn-institutional-container">
          <div className="cmn-transp-header-block">
            <span className="cmn-transp-section-badge">GOVERNANÇA • CAPÍTULO III</span>
            <h2 className="cmn-transp-section-title">
              Estrutura democrática<br />e controle interno.
            </h2>
            <p className="cmn-transp-section-subtitle">
              A gestão da Associação é organizada em três instâncias independentes de deliberação,
              administração e fiscalização, assegurando transparência, participação coletiva e
              separação rigorosa de poderes.
            </p>
          </div>

          {/* 3 Órgãos de Governança */}
          <div className="cmn-transp-gov-grid">
            {ORGAOS_GOVERNANCA.map((orgao) => (
              <article key={orgao.num} className="cmn-transp-gov-card">
                <div className="cmn-transp-gov-card__top">
                  <span className="cmn-transp-gov-card__num">{orgao.num}</span>
                  <span className="cmn-transp-gov-card__articles">{orgao.artigos}</span>
                </div>
                <h3 className="cmn-transp-gov-card__title">{orgao.nome}</h3>
                <span className="cmn-transp-gov-card__role">{orgao.papel}</span>
                <p className="cmn-transp-gov-card__desc">{orgao.resumo}</p>

                <ul className="cmn-transp-gov-card__list">
                  {orgao.destaques.map((item, i) => (
                    <li key={i}>
                      <CheckCircle2 size={14} className="cmn-transp-gov-card__check" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* 4 Salvaguardas de Integridade & Compliance */}
          <div className="cmn-transp-salvaguardas">
            <div className="cmn-transp-salvaguardas__header">
              <span className="cmn-transp-section-badge">INTEGRIDADE & COMPLIANCE</span>
              <h3 className="cmn-transp-salvaguardas__title">
                Regras estatutárias de proteção patrimonial e ética.
              </h3>
            </div>

            <div className="cmn-transp-salvaguardas__grid">
              {SALVAGUARDAS_INTEGRIDADE.map((item) => {
                const IconComponent = item.icon
                return (
                  <div key={item.id} className="cmn-transp-salvaguarda-card">
                    <div className="cmn-transp-salvaguarda-card__icon" aria-hidden="true">
                      <IconComponent size={18} />
                    </div>
                    <div className="cmn-transp-salvaguarda-card__body">
                      <span className="cmn-transp-salvaguarda-card__artigo">{item.artigo}</span>
                      <h4 className="cmn-transp-salvaguarda-card__title">{item.titulo}</h4>
                      <p className="cmn-transp-salvaguarda-card__text">{item.texto}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. TRANSPARÊNCIA ATIVA & REPOSITÓRIO (ART. 41º, § 1º)
          ============================================================ */}
      <section className="cmn-transp-docs" aria-label="Transparência Ativa e Documentos Públicos">
        <div className="cmn-institutional-container">
          <div className="cmn-transp-header-block">
            <span className="cmn-transp-section-badge">TRANSPARÊNCIA ATIVA • ART. 41º, § 1º</span>
            <h2 className="cmn-transp-section-title">
              Documentos públicos e<br />prestação de contas.
            </h2>
            <p className="cmn-transp-section-subtitle">
              Em cumprimento ao Parágrafo Primeiro do Art. 41º do Estatuto Social, este espaço
              reúne e organiza o acesso à relação de parcerias, planos de trabalho, valores
              recebidos, prestações de contas e demonstrações contábeis, com compromisso de
              manutenção pelo prazo mínimo de 10 (dez) anos após o encerramento de cada ajuste.
            </p>
          </div>

          {/* Barra de Filtros */}
          <div
            className="cmn-transp-filters"
            role="tablist"
            aria-label="Filtrar documentos de transparência por categoria"
          >
            {CATEGORIAS_DOCS.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={categoriaAtiva === cat}
                className={`cmn-transp-filter-btn${categoriaAtiva === cat ? ' cmn-transp-filter-btn--active' : ''}`}
                onClick={() => setCategoriaAtiva(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grade de Documentos */}
          <div className="cmn-transp-docs-grid">
            {docsFiltrados.map((doc) => (
              <article key={doc.id} className="cmn-transp-doc-card">
                <div className="cmn-transp-doc-card__top">
                  <span className="cmn-transp-doc-card__cat">
                    <FileText size={13} aria-hidden="true" />
                    <span>{doc.categoria}</span>
                  </span>
                  <span className="cmn-transp-doc-card__year">{doc.ano}</span>
                </div>

                <h3 className="cmn-transp-doc-card__title">{doc.titulo}</h3>
                <p className="cmn-transp-doc-card__desc">{doc.descricao}</p>

                <div className="cmn-transp-doc-card__meta">
                  <span className="cmn-transp-doc-card__legal">{doc.baseLegal}</span>
                  <span className="cmn-transp-doc-card__status">{doc.status}</span>
                </div>

                <div className="cmn-transp-doc-card__actions">
                  {doc.pdfUrl ? (
                    <a
                      href={doc.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cmn-transp-doc-card__link"
                    >
                      <span>BAIXAR DOCUMENTO (PDF)</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : doc.externalUrl ? (
                    <a
                      href={doc.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cmn-transp-doc-card__link"
                    >
                      <span>{doc.externalLabel}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : (
                    <a
                      href="#contatos-transparencia"
                      onClick={handleScrollToContacts}
                      className="cmn-transp-doc-card__link"
                    >
                      <span>SOLICITAR DOCUMENTO</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          5. CONSULTA ESTRUTURADA AO ESTATUTO SOCIAL (CAPS. I A VI)
          ============================================================ */}
      <section className="cmn-transp-estatuto" aria-label="Síntese dos Capítulos do Estatuto Social">
        <div className="cmn-institutional-container">
          <div className="cmn-transp-header-block">
            <span className="cmn-transp-section-badge">ESTATUTO SOCIAL • ARTS. 1º A 45º</span>
            <h2 className="cmn-transp-section-title">
              Estrutura completa do<br />nosso Estatuto.
            </h2>
            <p className="cmn-transp-section-subtitle">
              Navegue pelos seis capítulos da 1ª Alteração do Estatuto Social para conhecer em
              detalhes as diretrizes, garantias associativas, normas eleitorais e regras de
              prestação de contas da Associação.
            </p>
          </div>

          <div className="cmn-transp-accordion">
            {CAPITULOS_ESTATUTO.map((cap) => {
              const isOpen = openChapterId === cap.id
              return (
                <div
                  key={cap.id}
                  className={`cmn-transp-accordion__item${isOpen ? ' cmn-transp-accordion__item--open' : ''}`}
                >
                  <button
                    type="button"
                    className="cmn-transp-accordion__trigger"
                    onClick={() => setOpenChapterId(isOpen ? null : cap.id)}
                    aria-expanded={isOpen}
                    aria-controls={`panel-${cap.id}`}
                  >
                    <div className="cmn-transp-accordion__left">
                      <span className="cmn-transp-accordion__num">{cap.numero}</span>
                      <span className="cmn-transp-accordion__title">{cap.titulo}</span>
                    </div>
                    <div className="cmn-transp-accordion__right">
                      <span className="cmn-transp-accordion__arts">{cap.artigos}</span>
                      <ChevronDown
                        size={18}
                        className={`cmn-transp-chevron${isOpen ? ' cmn-transp-chevron--open' : ''}`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div id={`panel-${cap.id}`} className="cmn-transp-accordion__panel">
                      <ul className="cmn-transp-accordion__list">
                        {cap.itens.map((ponto, idx) => (
                          <li key={idx}>
                            <BookOpen size={14} className="cmn-transp-accordion__bullet" aria-hidden="true" />
                            <span>{ponto}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          6. CANAL DE TRANSPARÊNCIA, OUVIDORIA & ACESSO A DOCUMENTOS
          ============================================================ */}
      <section
        id="contatos-transparencia"
        className="cmn-transp-canal"
        aria-label="Canal de Transparência e Acesso a Documentos"
      >
        <div className="cmn-institutional-container">
          <div className="cmn-transp-canal__grid">
            <div className="cmn-transp-canal__content">
              <span className="cmn-transp-section-badge">ATENDIMENTO & CONTROLE SOCIAL</span>
              <h2 className="cmn-transp-section-title">
                Solicite documentos ou<br />fale com nossa gestão.
              </h2>
              <p className="cmn-transp-canal__desc">
                Parceiros, órgãos públicos, apoiadores e qualquer pessoa da comunidade podem
                solicitar cópia integral do Estatuto Social, certidões, atas, planos de trabalho ou
                prestações de contas pelos canais oficiais da Associação.
              </p>

              <div className="cmn-transp-canal__links">
                <Link to="/nosso-proposito" className="cmn-transp-canal__nav-link">
                  <Users size={15} aria-hidden="true" />
                  <span>CONHEÇA NOSSA EQUIPE E HISTÓRIA</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link to="/impacto-reconhecimentos" className="cmn-transp-canal__nav-link">
                  <ShieldCheck size={15} aria-hidden="true" />
                  <span>VER IMPACTO E RECONHECIMENTOS</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="cmn-transp-canal__card">
              <span className="cmn-transp-canal__card-tag">CANAIS OFICIAIS DE TRANSPARÊNCIA</span>

              <div className="cmn-transp-canal__list">
                <a
                  href="mailto:coletivomulheresnegras10@gmail.com?subject=Portal%20da%20Transpar%C3%AAncia%20-%20Solicita%C3%A7%C3%A3o%20de%20Informa%C3%A7%C3%B5es"
                  className="cmn-transp-canal__item"
                >
                  <Mail size={16} className="cmn-transp-canal__icon" aria-hidden="true" />
                  <div>
                    <strong>E-mail Institucional</strong>
                    <span>coletivomulheresnegras10@gmail.com</span>
                  </div>
                </a>

                <a
                  href="https://wa.me/5598970068832"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cmn-transp-canal__item"
                >
                  <Phone size={16} className="cmn-transp-canal__icon" aria-hidden="true" />
                  <div>
                    <strong>WhatsApp da Gestão</strong>
                    <span>+55 (98) 97006-8832</span>
                  </div>
                </a>

                <div className="cmn-transp-canal__item cmn-transp-canal__item--static">
                  <MapPin size={16} className="cmn-transp-canal__icon" aria-hidden="true" />
                  <div>
                    <strong>Sede - Casa das Pretas</strong>
                    <span>Av. José Sarney, nº 1, Bom Jesus, São Luís - MA</span>
                  </div>
                </div>

                <a
                  href="https://selo.tjma.jus.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cmn-transp-canal__item"
                >
                  <ExternalLink size={16} className="cmn-transp-canal__icon" aria-hidden="true" />
                  <div>
                    <strong>Verificação Cartorial (TJMA)</strong>
                    <span>2º RTD/RCPJ São Luís/MA • Registro nº 3.844</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Global */}
      <Footer />
    </div>
  )
}
