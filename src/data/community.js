// Perguntas e respostas da comunidade (fictícias, para demonstração).
export const ROLES = {
  pro: { label: 'Profissional', tone: 'pro' },
  veterano: { label: 'Já tem alvará', tone: 'vet' },
  iniciante: { label: 'Tirando o alvará', tone: 'new' },
};

const day = 24 * 60 * 60 * 1000;
const now = Date.now();

export const SEED_QUESTIONS = [
  {
    id: 'q1',
    step: 2,
    author: 'Marcos',
    role: 'iniciante',
    at: now - 2 * day,
    title: 'Perdi meu RG. Posso usar só a CNH?',
    body: 'Vou vender cachorro-quente perto da rodoviária e só tenho a carteira de motorista. Serve?',
    answers: [
      {
        id: 'a1',
        author: 'Juliana R.',
        role: 'pro',
        at: now - 2 * day + 3600e3,
        body: 'Serve sim. A CNH dentro da validade é documento de identificação com foto e já tem o número do CPF. Leve a física ou a digital no app CDT.',
        votes: 12,
      },
      {
        id: 'a2',
        author: 'Seu Antônio',
        role: 'veterano',
        at: now - day,
        body: 'Fiz com a CNH no ano passado e não tive problema nenhum.',
        votes: 5,
      },
    ],
  },
  {
    id: 'q2',
    step: 1,
    author: 'Patrícia',
    role: 'iniciante',
    at: now - 3 * day,
    title: 'Posso vender pipoca na frente da escola?',
    body: 'Queria ficar na saída dos alunos, umas 17h.',
    answers: [
      {
        id: 'a3',
        author: 'Carlos M.',
        role: 'pro',
        at: now - 3 * day + 7200e3,
        body: 'No mapa do app, o entorno das escolas aparece em vermelho: é área proibida para ambulantes. Uma opção é a Praça Central, que fica liberada até as 20h.',
        votes: 9,
      },
    ],
  },
  {
    id: 'q3',
    step: 3,
    author: 'Rafael',
    role: 'iniciante',
    at: now - 5 * day,
    title: 'Dá para fazer o pedido todo pela internet?',
    body: 'Trabalho de dia e não consigo ir na prefeitura em horário comercial.',
    answers: [
      {
        id: 'a4',
        author: 'Dona Lurdes',
        role: 'veterano',
        at: now - 4 * day,
        body: 'Eu fiz pelo protocolo online. Só precisei ir lá pegar o crachá no final.',
        votes: 7,
      },
      {
        id: 'a5',
        author: 'Juliana R.',
        role: 'pro',
        at: now - 4 * day + 3600e3,
        body: 'Isso mesmo. Só a vistoria (para barraca fixa ou comida) e a retirada do crachá são presenciais.',
        votes: 4,
      },
    ],
  },
  {
    id: 'q4',
    step: 2,
    author: 'Bruna',
    role: 'iniciante',
    at: now - 6 * day,
    title: 'Onde faço o curso de manipulação de alimentos?',
    body: 'Vou vender bolo de pote e salgados. Tem algum de graça?',
    answers: [
      {
        id: 'a6',
        author: 'Carlos M.',
        role: 'pro',
        at: now - 6 * day + 5400e3,
        body: 'O SEBRAE tem curso online gratuito de boas práticas. Ao terminar você baixa o certificado. A Vigilância Sanitária às vezes faz turmas presenciais também.',
        votes: 11,
      },
    ],
  },
  {
    id: 'q5',
    step: 4,
    author: 'Edson',
    role: 'iniciante',
    at: now - 8 * day,
    title: 'Meu pedido está parado há 2 semanas, é normal?',
    body: 'Fiz o protocolo e não mudou nada até agora.',
    answers: [
      {
        id: 'a7',
        author: 'Seu Antônio',
        role: 'veterano',
        at: now - 7 * day,
        body: 'O meu demorou uns 12 dias úteis. Vale ligar e perguntar se falta algum documento.',
        votes: 3,
      },
    ],
  },
  {
    id: 'q6',
    step: 5,
    author: 'Neide',
    role: 'iniciante',
    at: now - 9 * day,
    title: 'Sou MEI, pago a taxa do alvará mesmo assim?',
    body: '',
    answers: [],
  },
];
