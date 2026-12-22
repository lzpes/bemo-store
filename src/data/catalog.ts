export type Product = {
  id: string;
  brand: string;
  name: string;
  country: string;
  displayName: string;
  size: string;
  price: number;
  need: string[];
  description: string;
  benefits: string[];
  usage: string;
  details: string;
  source: string;
  image: string;
  images: string[];
};

export const products: Product[] = [
  {
    id: "nivelazione-pes",
    displayName: "Antitranspirante roll-on para os pés",
    size: "50 ml",
    brand: "Farmona",
    name: "Nivelazione Aktywny antyperspirant do stóp",
    country: "Polônia",
    price: 49.9,
    need: ["Suor excessivo", "Chulé e odor nos calçados"],
    description:
      "Antitranspirante roll-on para os pés, 50 ml. Um cuidado prático para a rotina de higiene dos pés.",
    benefits: [
      "Ajuda a controlar a transpiração dos pés, segundo o fabricante.",
      "Aplicador roll-on para uso localizado.",
      "Fórmula com niacinamida e extrato de sálvia.",
    ],
    usage:
      "Aplique na pele limpa e seca dos pés. Aguarde a absorção completa. Uso externo; siga as instruções da embalagem.",
    details:
      "50 ml • Linha Nivelazione • Não indicado para aplicação nos calçados. Produto candidato; importação e regularização no Brasil ainda não validadas.",
    source:
      "https://farmona.pl/sklep/nasze-marki/aktywny-antyperspirant-do-stop",
    image: "/images/nivelazione-pes.webp",
    images: ["/images/nivelazione-pes.webp"],
  },
  {
    id: "babaria-avena",
    displayName: "Desodorante roll-on de aveia",
    size: "50 ml",
    brand: "Babaria",
    name: "Desodorante roll-on de avena",
    country: "Espanha",
    price: 39.9,
    need: ["Suor excessivo", "Mau odor corporal"],
    description:
      "Desodorante roll-on com extrato de aveia, em embalagem de 50 ml, para o cuidado diário das axilas.",
    benefits: [
      "Fórmula sem álcool, conforme a marca.",
      "Extrato de aveia para cuidado da pele.",
      "Formato compacto de 50 ml.",
    ],
    usage:
      "Passe o roll-on nas axilas limpas e secas. Aguarde a absorção antes de se vestir. Suspenda o uso se houver irritação.",
    details:
      "50 ml • Uso nas axilas • A composição atual deve ser conferida no rótulo. Disponibilidade apenas demonstrativa.",
    source: "https://babaria.es/producto/desodorante-roll-on-avena/",
    image: "/images/babaria-avena.webp",
    images: ["/images/babaria-avena.webp", "/images/babaria-avena-back.webp"],
  },
  {
    id: "instituto-aloe",
    displayName: "Desodorante roll-on Aloe Vera",
    size: "75 ml",
    brand: "Instituto Español",
    name: "Desodorante Roll-on Aloe Vera",
    country: "Espanha",
    price: 39.9,
    need: ["Mau odor corporal", "Suor excessivo"],
    description:
      "Desodorante corporal em roll-on de 75 ml com aloe vera, pensado para a higiene diária das axilas.",
    benefits: [
      "Fórmula sem álcool, segundo o fabricante.",
      "Com extrato de aloe vera.",
      "Aplicação localizada em roll-on.",
    ],
    usage:
      "Aplique nas axilas, seguindo a orientação da embalagem original. Uso externo. Evite contato com os olhos e não ingira.",
    details:
      "75 ml • Uso nas axilas • Não substitui avaliação profissional para transpiração persistente ou alterações da pele.",
    source:
      "https://institutoespanol.com/producto/desodorante-roll-on-aloe-vera/",
    image: "/images/instituto-aloe.webp",
    images: ["/images/instituto-aloe.webp"],
  },
  {
    id: "blanx-whitening",
    displayName: "Creme dental Whitening",
    size: "75 ml",
    brand: "BlanX",
    name: "BlanX Whitening",
    country: "Itália",
    price: 49.9,
    need: ["Dentes amarelados"],
    description:
      "Creme dental de 75 ml com líquen islandês, sílicas e flúor. Proposto pela marca para a limpeza de manchas superficiais.",
    benefits: [
      "Limpeza diária dos dentes.",
      "Fórmula com sais de flúor.",
      "Ação sobre manchas superficiais descrita pelo fabricante; resultados individuais variam.",
    ],
    usage:
      "Use na escovação conforme o rótulo e a orientação do seu dentista. Confira na embalagem as instruções para a faixa etária.",
    details:
      "75 ml • 1450 ppm de flúor conforme a fórmula oficial consultada • Não equivale a clareamento odontológico.",
    source: "https://www.blanx.com/blanx-whitening",
    image: "/images/blanx-whitening.webp",
    images: ["/images/blanx-whitening.webp"],
  },
  {
    id: "bielenda-sebio",
    displayName: "Gel de limpeza facial Sebio Derm",
    size: "200 g",
    brand: "Bielenda",
    name: "Supremelab Sebio Derm Łagodny żel do mycia twarzy",
    country: "Polônia",
    price: 69.9,
    need: ["Oleosidade e limpeza facial"],
    description:
      "Gel de limpeza facial da linha Bielenda Professional Supremelab Sebio Derm. Versão de 200 g, conforme o catálogo oficial Supremelab de 2026.",
    benefits: [
      "Limpeza da pele do rosto.",
      "Linha destinada pela marca a pele mista e oleosa.",
      "Textura em gel para a rotina de higiene.",
    ],
    usage:
      "Siga as instruções do rótulo original. Detalhamento do modo de uso pendente de validação com o fornecedor antes da venda.",
    details:
      "200 g • Uso facial • Não anunciado como tratamento de acne nem como produto para acne corporal. Fórmula e rotulagem brasileira pendentes.",
    source:
      "https://bielenda.com/supremelab-sebio-derm-lagodny-zel-do-mycia-twarzy-z-kompleksem-antybakteryjnym-190-g",
    image: "/images/bielenda-sebio.webp",
    images: ["/images/bielenda-sebio.webp"],
  },
  {
    id: "tolpa-sebio",
    displayName: "Gel de limpeza facial microesfoliante",
    size: "150 ml",
    brand: "Tołpa",
    name: "Dermo Face Sebio Mikrozłuszczający żel peelingujący do mycia twarzy",
    country: "Polônia",
    price: 69.9,
    need: ["Oleosidade e limpeza facial"],
    description:
      "Gel de limpeza facial microesfoliante de 150 ml, com turfa tołpa e partículas esfoliantes, apresentado no catálogo oficial do grupo Bielenda.",
    benefits: [
      "Limpeza facial com esfoliação suave.",
      "Auxilia na remoção de células mortas.",
      "Indicado pela marca para pele mista e oleosa.",
    ],
    usage:
      "Distribua na pele úmida do rosto, evitando a região dos olhos. Massageie suavemente em movimentos circulares e enxágue.",
    details:
      "150 ml • Tubo • Uso facial • Não indicado aqui para acne corporal. Consulte o rótulo atualizado e interrompa o uso em caso de irritação.",
    source:
      "https://bielenda.com/tolpa-sebio-zel-do-mycia-twarzy-peelingujacy-150-ml",
    image: "/images/tolpa-sebio.webp",
    images: ["/images/tolpa-sebio.webp"],
  },
];

export const brands = [...new Set(products.map((product) => product.brand))];
export const needs = [
  "Queda de cabelo",
  "Suor excessivo",
  "Mau hálito",
  "Mau odor corporal",
  "Acne corporal",
  "Pelos encravados",
  "Dificuldade para dormir",
  "Ronco",
  "Chulé e odor nos calçados",
  "Atrito entre as coxas",
  "Unhas frágeis",
  "Dentes amarelados",
  "Oleosidade e limpeza facial",
];
