// Conteúdo ILUSTRATIVO para o protótipo do Ideathon.
// As regras são plausíveis, mas não são as normas oficiais de Francisco Beltrão.

export const PROFILE_QUESTIONS = [
  {
    id: 'produto',
    title: 'O que você vai vender?',
    help: 'Isso muda os documentos que a prefeitura pede.',
    options: [
      { value: 'alimentos_preparados', label: 'Comida feita na hora', hint: 'Lanches, pastel, espetinho, milho' },
      { value: 'alimentos_embalados', label: 'Alimentos ou bebidas embalados', hint: 'Água, refrigerante, doces industrializados' },
      { value: 'produtos', label: 'Produtos e artesanato', hint: 'Roupas, acessórios, brinquedos, artesanato' },
      { value: 'servicos', label: 'Serviços', hint: 'Engraxate, chaveiro, consertos rápidos' },
    ],
  },
  {
    id: 'mei',
    title: 'Você já tem MEI (CNPJ)?',
    help: 'O MEI é gratuito e ajuda a tirar o alvará. Se não tiver, a gente te ensina.',
    options: [
      { value: 'sim', label: 'Sim, já tenho', hint: 'Tenho o certificado CCMEI' },
      { value: 'nao', label: 'Ainda não', hint: 'Vou precisar abrir' },
      { value: 'naosei', label: 'Não sei o que é isso', hint: 'Sem problema, explicamos' },
    ],
  },
  {
    id: 'ponto',
    title: 'Como você vai vender?',
    help: 'Barracas em ponto fixo passam por vistoria.',
    options: [
      { value: 'fixo', label: 'Ponto fixo', hint: 'Barraca, trailer ou food truck parado' },
      { value: 'movel', label: 'Andando pela cidade', hint: 'Carrinho, bicicleta, isopor ou a pé' },
    ],
  },
  {
    id: 'gas',
    title: 'Vai usar gás ou fogo?',
    help: 'Botijão de gás exige cuidados extras de segurança.',
    showIf: (p) => p.produto === 'alimentos_preparados',
    options: [
      { value: 'sim', label: 'Sim', hint: 'Botijão, chapa, fritadeira a gás' },
      { value: 'nao', label: 'Não', hint: 'Só elétrico ou nada' },
    ],
  },
];

export const PRODUCT_LABEL = {
  alimentos_preparados: 'Comida feita na hora',
  alimentos_embalados: 'Alimentos embalados',
  produtos: 'Produtos e artesanato',
  servicos: 'Serviços',
};

const isFood = (p) => p.produto === 'alimentos_preparados' || p.produto === 'alimentos_embalados';

// Cada etapa tem tarefas; algumas só aparecem para certos perfis.
const STEPS = [
  {
    n: 1,
    title: 'Consulte o local e horário',
    short: 'Consulte a viabilidade',
    kicker: 'Etapa 01 • Viabilidade',
    headline: ['Onde e quando', 'você pode vender.'],
    intro: 'Antes de pedir o alvará, escolha uma área permitida pela prefeitura.',
    note: 'Cada área tem horários e produtos permitidos. Use o mapa para ver o que vale para você.',
    tasks: [
      {
        id: 's1-mapa',
        title: 'Escolha uma área permitida no mapa',
        desc: 'Toque em uma área verde e depois em “Escolher esta área”.',
        action: 'map',
      },
      {
        id: 's1-horario',
        title: 'Confira os horários da sua área',
        desc: 'Fora do horário, a venda não é permitida.',
        how: 'No mapa, toque na área escolhida: os dias e horários aparecem no cartão de baixo.',
      },
      {
        id: 's1-produto',
        title: 'Veja se seu produto é aceito ali',
        desc: 'Algumas áreas não aceitam comida feita na hora.',
        how: 'O cartão da área mostra “Seu produto é aceito aqui” em verde quando está tudo certo.',
      },
    ],
  },
  {
    n: 2,
    title: 'Organize os documentos',
    short: 'Organize os documentos',
    kicker: 'Etapa 02 • Documentação',
    headline: ['Tudo em mãos,', 'sem dor de cabeça.'],
    intro: 'Separe os documentos e marque o que já tem.',
    note: 'Esta é uma lista inicial. A prefeitura pode pedir outros documentos conforme a atividade.',
    tasks: [
      {
        id: 's2-rg',
        title: 'Identificação do responsável',
        desc: 'RG ou CNH e CPF',
        how: 'Se perdeu o RG, a 2ª via é feita no Instituto de Identificação do Paraná. O CPF pode ser consultado de graça no site da Receita Federal.',
      },
      {
        id: 's2-endereco',
        title: 'Comprovante de residência',
        desc: 'Conta de luz, água ou telefone recente',
        how: 'Pode ser no nome de um familiar. Se morar de aluguel, o contrato de locação também serve.',
      },
      {
        id: 's2-mei',
        title: 'Certificado do MEI (CCMEI)',
        desc: 'CNPJ de microempreendedor',
        when: (p) => p.mei === 'sim',
        how: 'Você baixa o CCMEI de novo, de graça, no Portal do Empreendedor (gov.br/mei).',
      },
      {
        id: 's2-abrir-mei',
        title: 'Abra seu MEI (é grátis)',
        desc: 'Leva uns 15 minutos no gov.br',
        when: (p) => p.mei !== 'sim',
        how: 'Acesse gov.br/mei com sua conta gov.br, escolha a atividade de comércio ambulante e finalize. Não pague ninguém para isso: o cadastro é gratuito. Na Sala do Empreendedor da prefeitura também ajudam.',
      },
      {
        id: 's2-foto',
        title: 'Foto 3x4 recente',
        desc: 'Para o crachá de ambulante',
        how: 'Pode ser tirada em qualquer estúdio de foto ou farmácia que faça o serviço.',
      },
      {
        id: 's2-saude',
        title: 'Atestado de saúde',
        desc: 'Para quem manipula alimentos',
        when: isFood,
        how: 'Peça na Unidade Básica de Saúde (posto) do seu bairro. É gratuito pelo SUS.',
      },
      {
        id: 's2-curso',
        title: 'Curso de boas práticas com alimentos',
        desc: 'Certificado de manipulador',
        when: (p) => p.produto === 'alimentos_preparados',
        how: 'Existem cursos gratuitos e online (ex.: SEBRAE e Vigilância Sanitária). Guarde o certificado em PDF ou impresso.',
      },
      {
        id: 's2-barraca',
        title: 'Fotos e medidas da barraca',
        desc: 'Frente, lateral e largura x comprimento',
        when: (p) => p.ponto === 'fixo',
        how: 'Tire fotos com o celular e anote as medidas com uma trena. A prefeitura usa isso para ver se cabe no espaço.',
      },
      {
        id: 's2-gas',
        title: 'Declaração de segurança do gás',
        desc: 'Botijão com válvula e mangueira na validade',
        when: (p) => p.gas === 'sim',
        how: 'Confira a validade da mangueira e do registro (vem impresso). Em caso de dúvida, peça orientação ao Corpo de Bombeiros.',
      },
    ],
  },
  {
    n: 3,
    title: 'Faça a solicitação',
    short: 'Faça a solicitação',
    kicker: 'Etapa 03 • Pedido',
    headline: ['Hora de pedir', 'o seu alvará.'],
    intro: 'Com os documentos prontos, faça o pedido na prefeitura.',
    note: 'O pedido pode ser feito pelo protocolo online da prefeitura ou presencialmente no setor de atendimento.',
    tasks: [
      {
        id: 's3-protocolo',
        title: 'Abra o pedido de licença de ambulante',
        desc: 'Online ou no balcão de atendimento da prefeitura',
        how: 'Procure por “Licença para comércio ambulante” no protocolo da prefeitura. Presencialmente, leve todos os documentos da etapa 2.',
      },
      {
        id: 's3-anexos',
        title: 'Anexe os documentos da etapa 2',
        desc: 'Fotos legíveis ou cópias',
        how: 'Fotografe com boa luz, sem cortar as bordas. Se for presencial, leve original e cópia.',
      },
      {
        id: 's3-vigilancia',
        title: 'Peça a licença da Vigilância Sanitária',
        desc: 'Obrigatória para alimentos',
        when: isFood,
        how: 'O pedido é feito junto com o alvará ou na Vigilância Sanitária municipal. Eles podem agendar uma visita para olhar seu carrinho ou barraca.',
      },
      {
        id: 's3-numero',
        title: 'Anote o número do protocolo',
        desc: 'Você vai usar para acompanhar o pedido',
        action: 'protocol',
      },
    ],
  },
  {
    n: 4,
    title: 'Acompanhe a análise',
    short: 'Acompanhe a análise',
    kicker: 'Etapa 04 • Análise',
    headline: ['Pedido feito.', 'Agora é acompanhar.'],
    intro: 'A prefeitura analisa o pedido e pode pedir correções.',
    note: 'O prazo de análise costuma variar entre 5 e 15 dias úteis (valor ilustrativo).',
    tasks: [
      {
        id: 's4-consulta',
        title: 'Consulte o andamento do protocolo',
        desc: 'Uma vez por semana já é suficiente',
        how: 'Use o número anotado na etapa 3 no site da prefeitura ou ligue para o atendimento.',
      },
      {
        id: 's4-vistoria',
        title: 'Receba a vistoria',
        desc: 'A fiscalização confere a barraca ou carrinho',
        when: (p) => p.ponto === 'fixo' || p.produto === 'alimentos_preparados',
        how: 'Deixe a barraca limpa e montada como vai usar. Tenha os documentos à mão.',
      },
      {
        id: 's4-pendencias',
        title: 'Resolva as pendências, se houver',
        desc: 'Documento faltando ou foto ilegível',
        how: 'Se pedirem correção, responda pelo mesmo protocolo. Isso evita começar tudo de novo.',
      },
    ],
  },
  {
    n: 5,
    title: 'Emita seu alvará',
    short: 'Emita seu alvará',
    kicker: 'Etapa 05 • Alvará',
    headline: ['Quase lá!', 'Seu alvará na mão.'],
    intro: 'Pedido aprovado: falta pagar a taxa e retirar o documento.',
    note: 'O alvará de ambulante costuma valer por 1 ano e precisa ser renovado.',
    tasks: [
      {
        id: 's5-taxa',
        title: 'Pague a taxa de licença',
        desc: 'Boleto (guia) emitido pela prefeitura',
        how: 'A guia pode ser paga em bancos, lotéricas ou pelo app do banco. MEIs podem ter desconto ou isenção conforme a lei municipal.',
      },
      {
        id: 's5-retirar',
        title: 'Retire o alvará e o crachá',
        desc: 'Digital ou no balcão da prefeitura',
        how: 'Imprima ou salve no celular. O crachá de ambulante é retirado presencialmente.',
      },
      {
        id: 's5-visivel',
        title: 'Deixe o alvará sempre visível',
        desc: 'A fiscalização pode pedir a qualquer hora',
        how: 'Use uma capinha plástica presa na barraca ou o crachá pendurado.',
      },
      {
        id: 's5-renovar',
        title: 'Anote a data de renovação',
        desc: 'Renove antes de vencer',
        how: 'Coloque um lembrete no celular 30 dias antes do vencimento.',
      },
    ],
  },
];

export function buildSteps(profile) {
  return STEPS.map((s) => ({
    ...s,
    tasks: s.tasks.filter((t) => !t.when || t.when(profile || {})),
  }));
}

export function computeProgress(steps, checks) {
  const status = steps.map((s) => s.tasks.length > 0 && s.tasks.every((t) => checks[t.id]));
  let current = status.findIndex((d) => !d);
  if (current === -1) current = steps.length; // tudo concluído
  const doneCount = status.filter(Boolean).length;
  const totalTasks = steps.reduce((a, s) => a + s.tasks.length, 0);
  const doneTasks = steps.reduce((a, s) => a + s.tasks.filter((t) => checks[t.id]).length, 0);
  return { status, current, doneCount, totalTasks, doneTasks };
}
