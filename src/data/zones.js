// Áreas FICTÍCIAS de comércio ambulante em Francisco Beltrão (PR).
// Simulam dados que seriam recebidos da prefeitura.
export const CITY_CENTER = [-26.0815, -53.0553];

const rect = (lat, lng, h, w) => [
  [lat + h, lng - w],
  [lat + h, lng + w],
  [lat - h, lng + w],
  [lat - h, lng - w],
];

const ALL = ['alimentos_preparados', 'alimentos_embalados', 'produtos', 'servicos'];
const WEEK = [0, 1, 2, 3, 4, 5, 6];
const WEEKDAYS = [1, 2, 3, 4, 5];

export const ZONES = [
  {
    id: 'z1',
    name: 'Praça Central',
    type: 'permitida',
    days: WEEK,
    hours: [[8, 20]],
    vagas: 12,
    ocupadas: 9,
    products: ALL,
    rules: ['Barracas de até 2 x 2 m', 'Proibido som alto', 'Lixeira própria obrigatória'],
    coords: rect(-26.0805, -53.0548, 0.0009, 0.0011),
  },
  {
    id: 'z2',
    name: 'Avenida Comercial (noite)',
    type: 'restrita',
    days: WEEK,
    hours: [[18, 23]],
    vagas: 8,
    ocupadas: 3,
    products: ['alimentos_preparados', 'alimentos_embalados'],
    rules: ['Somente alimentos', 'Liberado só à noite, após fechamento do comércio', 'Não bloquear a calçada'],
    coords: [
      [-26.0822, -53.0590],
      [-26.0816, -53.0590],
      [-26.0812, -53.0500],
      [-26.0818, -53.0500],
    ],
  },
  {
    id: 'z3',
    name: 'Entorno do Terminal Rodoviário',
    type: 'permitida',
    days: WEEK,
    hours: [[6, 22]],
    vagas: 10,
    ocupadas: 10,
    products: ['alimentos_embalados', 'produtos', 'servicos'],
    rules: ['Somente ambulantes móveis', 'Comida feita na hora não é aceita aqui'],
    coords: rect(-26.0772, -53.0612, 0.0008, 0.0012),
  },
  {
    id: 'z4',
    name: 'Feira do Produtor',
    type: 'restrita',
    days: [3, 6],
    hours: [[6, 12]],
    vagas: 20,
    ocupadas: 14,
    products: ALL,
    rules: ['Quartas e sábados de manhã', 'Montar a barraca até as 6h30'],
    coords: rect(-26.0848, -53.0520, 0.0007, 0.0013),
  },
  {
    id: 'z5',
    name: 'Parque Ambiental',
    type: 'restrita',
    days: [0, 6],
    hours: [[9, 19]],
    vagas: 6,
    ocupadas: 2,
    products: ['alimentos_embalados', 'produtos'],
    rules: ['Somente sábados e domingos', 'Proibido uso de gás', 'Leve o lixo embora'],
    coords: [
      [-26.0745, -53.0505],
      [-26.0738, -53.0470],
      [-26.0762, -53.0462],
      [-26.0770, -53.0498],
    ],
  },
  {
    id: 'z6',
    name: 'Parque de Exposições',
    type: 'permitida',
    days: [5, 6, 0],
    hours: [[10, 23]],
    vagas: 15,
    ocupadas: 4,
    products: ALL,
    rules: ['Sextas, sábados e domingos', 'Em grandes eventos, inscrição separada'],
    coords: rect(-26.0880, -53.0625, 0.0013, 0.0016),
  },
  {
    id: 'z7',
    name: 'Entorno do Hospital',
    type: 'proibida',
    days: WEEK,
    hours: [],
    products: [],
    rules: ['Área de silêncio e acesso de ambulâncias', 'Venda ambulante proibida a qualquer hora'],
    coords: rect(-26.0790, -53.0505, 0.0007, 0.0009),
  },
  {
    id: 'z8',
    name: 'Área escolar',
    type: 'proibida',
    days: WEEKDAYS,
    hours: [],
    products: [],
    rules: ['Raio de 100 m das escolas', 'Proibido para proteger os alunos e o trânsito'],
    coords: rect(-26.0835, -53.0585, 0.0006, 0.0008),
  },
];

export const TYPE_LABEL = {
  permitida: 'Liberada',
  restrita: 'Horário restrito',
  proibida: 'Proibida',
};

export const DAY_NAMES = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export function formatDays(days) {
  if (days.length === 7) return 'Todos os dias';
  return days.map((d) => DAY_NAMES[d]).join(', ');
}

export function formatHours(hours) {
  if (!hours.length) return '—';
  return hours.map(([a, b]) => `${String(a).padStart(2, '0')}h às ${String(b).padStart(2, '0')}h`).join(' e ');
}

export function isOpenAt(zone, date = new Date()) {
  if (zone.type === 'proibida') return false;
  if (!zone.days.includes(date.getDay())) return false;
  const h = date.getHours() + date.getMinutes() / 60;
  return zone.hours.some(([a, b]) => h >= a && h < b);
}

// Períodos usados no filtro do mapa
export const PERIODS = {
  manha: [6, 12],
  tarde: [12, 18],
  noite: [18, 24],
};

export function coversPeriod(zone, [pa, pb]) {
  if (zone.type === 'proibida') return false;
  return zone.hours.some(([a, b]) => a < pb && b > pa);
}
