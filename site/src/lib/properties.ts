export type Property = {
  id: string;
  titulo: string;
  descricao: string;
  preco: number;
  tipo: string;
  finalidade: string;
  cidade: string;
  bairro: string;
  endereco: string;
  quartos: number;
  banheiros: number;
  garagem: number;
  area_m2: number;
  destaque: boolean;
  vendido: boolean;
  imagens: string[];
  created_at: string;
  updated_at?: string;
};

export const TIPOS = [
  { value: "casa", label: "Casa" },
  { value: "apartamento", label: "Apartamento" },
  { value: "sobrado", label: "Sobrado" },
  { value: "terreno", label: "Terreno" },
  { value: "comercial", label: "Comercial" },
  { value: "rural", label: "Rural" },
];

export const FINALIDADES = [
  { value: "venda", label: "Venda" },
  { value: "aluguel", label: "Aluguel" },
];

export const formatBRL = (n: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n || 0);

export const WHATSAPP_NUMBER = "5547996220312";
export const WHATSAPP_MESSAGE = "Olá, tenho interesse em um imóvel da Cristiane Streit Imóveis.";
export const whatsappLink = (msg = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export const CRECI = "CRECI 50316-F";
