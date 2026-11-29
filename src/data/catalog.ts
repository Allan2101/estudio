export type Zone = "testa" | "olhos" | "nariz" | "macas" | "labios" | "queixo" | "mandibula" | "pescoco";

export const ZONE_LABEL: Record<Zone, string> = {
  testa: "Testa",
  olhos: "Olhar",
  nariz: "Nariz",
  macas: "Maçãs do rosto",
  labios: "Lábios",
  queixo: "Queixo",
  mandibula: "Contorno",
  pescoco: "Pescoço",
};

export type SessionOption = { id: string; label: string; detail: string; multiplier: number };

export const SESSION_OPTIONS: SessionOption[] = [
  { id: "avulsa", label: "Sessão avulsa", detail: "1 sessão", multiplier: 1 },
  { id: "pacote3", label: "Pacote 3 sessões", detail: "−12% · 1 a cada 15 dias", multiplier: 3 * 0.88 },
  { id: "pacote5", label: "Pacote 5 sessões", detail: "−18% · protocolo completo", multiplier: 5 * 0.82 },
];

export type Ritual = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  duration: number;
  comfort: number;
  downtime: string;
  tags: [string, string, string];
  zones: Zone[];
  price: number;
  goal: string;
  specialist: string;
};

export const RITUALS: Ritual[] = [
  {
    id: "limpeza-aura",
    name: "Limpeza Profunda Aura",
    tagline: "Poros respirando, pele leve",
    description:
      "Higienização em camadas, peeling ultrassônico, extração delicada e máscara calmante de argila verde. Sai leve, sem vermelhidão aparente.",
    duration: 75,
    comfort: 5,
    downtime: "Sem afastamento",
    tags: ["Peeling ultrassônico", "Extração suave", "Argila verde"],
    zones: ["testa", "nariz", "macas", "queixo"],
    price: 290,
    goal: "Pele limpa e equilibrada",
    specialist: "Esteticista sênior",
  },
  {
    id: "glow-vitamina-c",
    name: "Glow de Vitamina C",
    tagline: "Luminosidade no mesmo dia",
    description:
      "Esfoliação enzimática, vitamina C pura veiculada por ultrassom e máscara de LED âmbar. O favorito antes de eventos.",
    duration: 60,
    comfort: 5,
    downtime: "Sem afastamento",
    tags: ["Vitamina C 20%", "LED âmbar", "Efeito glow"],
    zones: ["testa", "macas", "nariz", "queixo"],
    price: 340,
    goal: "Viço e luminosidade",
    specialist: "Esteticista sênior",
  },
  {
    id: "microagulhamento",
    name: "Microagulhamento Drug Delivery",
    tagline: "Textura refinada e firmeza",
    description:
      "Microcanais controlados com ativos regeneradores. Estimula colágeno, suaviza marcas e poros dilatados com anestésico tópico.",
    duration: 90,
    comfort: 3,
    downtime: "1–2 dias de leve rubor",
    tags: ["Anestésico tópico", "Fatores de crescimento", "Colágeno"],
    zones: ["testa", "macas", "queixo", "mandibula"],
    price: 680,
    goal: "Textura e marcas",
    specialist: "Biomédica esteta",
  },
  {
    id: "bioestimulador",
    name: "Bioestimulador de Colágeno",
    tagline: "Firmeza que vem de dentro",
    description:
      "Aplicação estratégica para devolver sustentação ao contorno. Resultado progressivo e natural ao longo de 60 a 90 dias.",
    duration: 60,
    comfort: 3,
    downtime: "Pode haver leve inchaço",
    tags: ["Resultado natural", "Ação progressiva", "Contorno definido"],
    zones: ["macas", "mandibula", "pescoco"],
    price: 1850,
    goal: "Firmeza e contorno",
    specialist: "Médica dermatologista",
  },
  {
    id: "laser-uniformizacao",
    name: "Laser de Uniformização",
    tagline: "Tom uniforme e viço",
    description:
      "Laser fracionado de baixa intensidade para manchas, textura e poros. Ponteira resfriada e protocolo para todos os fototipos.",
    duration: 45,
    comfort: 4,
    downtime: "Aspecto de lixa por 3 dias",
    tags: ["Ponteira resfriada", "Todos os fototipos", "Manchas & poros"],
    zones: ["testa", "macas", "nariz", "labios"],
    price: 1200,
    goal: "Manchas e tom uniforme",
    specialist: "Médica dermatologista",
  },
  {
    id: "peeling-renovador",
    name: "Peeling Renovador",
    tagline: "Pele nova, marcas suavizadas",
    description:
      "Peeling químico personalizado ao seu fototipo para clarear manchas, afinar textura e renovar a superfície da pele.",
    duration: 50,
    comfort: 4,
    downtime: "Descamação fina por 4 dias",
    tags: ["Ácidos combinados", "Personalizado", "Clareador"],
    zones: ["testa", "macas", "queixo"],
    price: 420,
    goal: "Manchas e textura",
    specialist: "Biomédica esteta",
  },
  {
    id: "drenagem-gua-sha",
    name: "Drenagem Facial & Gua Sha",
    tagline: "Desincha, contorna e relaxa",
    description:
      "Drenagem manual com pedras de quartzo rosa e gua sha morno. Rosto desinchado, contorno marcado e mente em silêncio.",
    duration: 50,
    comfort: 5,
    downtime: "Sem afastamento",
    tags: ["Quartzo rosa", "Pedras mornas", "Contorno marcado"],
    zones: ["olhos", "macas", "mandibula", "pescoco"],
    price: 220,
    goal: "Desinchar e relaxar",
    specialist: "Terapeuta corporal",
  },
  {
    id: "ritual-casa-aura",
    name: "Ritual Casa Aura",
    tagline: "Spa facial assinatura · 2 horas",
    description:
      "Escalda-pés, limpeza, esfoliação, massagem craniana, máscara de ouro e LED. A nossa experiência completa, do chá à última gota de sérum.",
    duration: 120,
    comfort: 5,
    downtime: "Sem afastamento",
    tags: ["Máscara de ouro", "Massagem craniana", "Escalda-pés"],
    zones: ["testa", "olhos", "nariz", "macas", "labios", "queixo", "mandibula", "pescoco"],
    price: 790,
    goal: "Experiência completa",
    specialist: "Terapeuta + esteticista",
  },
];

export type Complement = {
  id: string;
  name: string;
  detail: string;
  duration: number;
  price: number;
  zones: Zone[];
};

export const COMPLEMENT_DISCOUNT = 0.2;

export const COMPLEMENTS: Complement[] = [
  { id: "led-vermelho", name: "Máscara de LED vermelho", detail: "Acalma e acelera a recuperação", duration: 15, price: 120, zones: ["testa", "macas", "queixo"] },
  { id: "olhar-descansado", name: "Olhar descansado", detail: "Patches gelados e drenagem periorbital", duration: 15, price: 110, zones: ["olhos"] },
  { id: "labios-veludo", name: "Lábios de veludo", detail: "Esfoliação e hidratação profunda", duration: 10, price: 80, zones: ["labios"] },
  { id: "massagem-craniana", name: "Massagem craniana", detail: "Óleos mornos e pontos de tensão", duration: 20, price: 140, zones: ["testa"] },
  { id: "gua-sha-pescoco", name: "Gua sha de colo e pescoço", detail: "Libera a tensão da nuca", duration: 15, price: 120, zones: ["pescoco", "mandibula"] },
  { id: "mascara-ouro", name: "Máscara de ouro 24k", detail: "Brilho e firmeza instantâneos", duration: 20, price: 190, zones: ["testa", "macas", "nariz", "queixo"] },
];

export type WelcomeDrink = { id: string; name: string; notes: string; color: string; kind: "cup" | "glass" | "bottle" };

export const WELCOME_DRINKS: WelcomeDrink[] = [
  { id: "camomila-lavanda", name: "Chá de camomila & lavanda", notes: "Floral, calmante · servido morno", color: "#E7C878", kind: "cup" },
  { id: "verde-gengibre", name: "Chá verde com gengibre", notes: "Fresco, levemente picante", color: "#A9BC7E", kind: "cup" },
  { id: "espresso", name: "Espresso de torra clara", notes: "Notas de mel e castanha", color: "#6B4A33", kind: "cup" },
  { id: "agua-pepino", name: "Água com pepino & alecrim", notes: "Gelada, para hidratar", color: "#CFE3D8", kind: "glass" },
  { id: "kombucha", name: "Kombucha de hibisco", notes: "Probiótica, sem álcool", color: "#C46A72", kind: "bottle" },
  { id: "golden-milk", name: "Golden milk", notes: "Cúrcuma, canela e leite vegetal", color: "#E2B04A", kind: "glass" },
];

export type Product = {
  id: string;
  name: string;
  detail: string;
  size: string;
  price: number;
  pairsWith: string[];
  color: string;
  shape: "dropper" | "tube" | "jar" | "stone" | "pump";
};

export const PRODUCTS: Product[] = [
  { id: "serum-c", name: "Sérum Vitamina C 15%", detail: "Antioxidante e iluminador", size: "30 ml", price: 189, pairsWith: ["glow-vitamina-c", "peeling-renovador", "laser-uniformizacao"], color: "#E8A84A", shape: "dropper" },
  { id: "fps-mineral", name: "Protetor Mineral FPS 50", detail: "Toque seco, cor universal", size: "50 g", price: 129, pairsWith: ["laser-uniformizacao", "peeling-renovador", "microagulhamento"], color: "#E9DCCB", shape: "tube" },
  { id: "barreira-ceramidas", name: "Creme Barreira Ceramidas", detail: "Repara e acalma a pele", size: "50 g", price: 159, pairsWith: ["microagulhamento", "peeling-renovador", "limpeza-aura"], color: "#DCE5DE", shape: "jar" },
  { id: "oleo-rosa", name: "Óleo de Rosa Mosqueta", detail: "Regenera e nutre à noite", size: "20 ml", price: 139, pairsWith: ["bioestimulador", "ritual-casa-aura", "drenagem-gua-sha"], color: "#D99A8A", shape: "dropper" },
  { id: "mascara-noturna", name: "Máscara Calmante Noturna", detail: "Centella e aveia coloidal", size: "75 g", price: 119, pairsWith: ["limpeza-aura", "glow-vitamina-c", "ritual-casa-aura"], color: "#B9C9B4", shape: "pump" },
  { id: "gua-sha-quartzo", name: "Gua Sha de Quartzo Rosa", detail: "Para o ritual em casa", size: "Pedra natural", price: 149, pairsWith: ["drenagem-gua-sha", "bioestimulador", "ritual-casa-aura"], color: "#EBC3C0", shape: "stone" },
];

export type Unit = {
  id: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
  maps: string;
  tone: string;
};

export const UNITS: Unit[] = [
  { id: "jardins", name: "Jardins", address: "Rua das Magnólias, 216", hours: "Ter–Sáb · 9h às 20h", phone: "(11) 0000-0101", maps: "https://www.google.com/maps/search/?api=1&query=Jardins+S%C3%A3o+Paulo", tone: "#2C3E35" },
  { id: "itaim", name: "Itaim Bibi", address: "Alameda dos Ipês, 1080", hours: "Ter–Sáb · 8h às 21h", phone: "(11) 0000-0102", maps: "https://www.google.com/maps/search/?api=1&query=Itaim+Bibi+S%C3%A3o+Paulo", tone: "#7A5C43" },
  { id: "higienopolis", name: "Higienópolis", address: "Rua da Serenidade, 45", hours: "Ter–Dom · 10h às 19h", phone: "(11) 0000-0103", maps: "https://www.google.com/maps/search/?api=1&query=Higien%C3%B3polis+S%C3%A3o+Paulo", tone: "#5E6F63" },
];

export const PROFESSIONALS = [
  { id: "qualquer", name: "Sem preferência", role: "A primeira agenda livre" },
  { id: "helena", name: "Helena Prado", role: "Esteticista sênior" },
  { id: "marina", name: "Dra. Marina Lins", role: "Dermatologista" },
  { id: "julia", name: "Júlia Ferraz", role: "Biomédica esteta" },
];

export const SKIN_DIAGNOSIS = {
  id: "diagnostico-pele",
  name: "Diagnóstico de pele com luz de Wood",
  detail: "Mapeamento de manchas, oleosidade e hidratação · cortesia na 1ª visita",
  duration: 15,
  price: 0,
};

export const ritualById = (id: string) => RITUALS.find((r) => r.id === id);
export const complementById = (id: string) => COMPLEMENTS.find((c) => c.id === id);
export const drinkById = (id: string) => WELCOME_DRINKS.find((d) => d.id === id);
export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);
export const unitById = (id: string) => UNITS.find((u) => u.id === id);
