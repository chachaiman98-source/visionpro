
export type Role = 'customer' | 'seller' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  password?: string;
  avatar?: string;
  location?: string;
  status?: 'active' | 'blocked';
}

export type LensType = 'minus' | 'plus' | 'anti-radiasi' | 'polarized' | 'normal';
export type GlassCategory = 'VR' | 'Cycling' | 'Vision Original';
export type PaymentMethod = 'bank' | 'qris' | 'ewallet' | 'cod';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: GlassCategory;
  lensType: LensType[];
  brand: string;
  stock: number;
  image: string;
  sellerId: string;
  specs?: ProductSpec[];
}

export interface CategoryDetail {
  title: string;
  img: string;
  category: GlassCategory;
  description: string;
  features: string[];
}

export interface SiteSettings {
  heroImage: string;
  categories: CategoryDetail[];
}

export interface CartItem extends Product {
  quantity: number;
}

export type OrderStatus = 'pending' | 'diproses' | 'dikirim' | 'selesai' | 'ditolak';

export interface Order {
  id: string;
  customerId: string;
  sellerId: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  walletProvider?: string;
  paymentProof?: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
}
