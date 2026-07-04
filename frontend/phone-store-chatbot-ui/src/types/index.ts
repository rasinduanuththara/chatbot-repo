export interface Product {
  id: number;
  brand: string;
  model: string;
  price: number;
  ram: string;
  storage: string;
  stock_status: string;
  image: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  products?: Product[];
}

export interface ChatResponse {
  reply: string;
  products: Product[];
}