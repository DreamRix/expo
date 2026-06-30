export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  badge?: "nouveau" | "promo" | "bestseller";
  inStock: boolean;
  reference: string;
  compatibleWith?: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  count: number;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: string;
  icon: string;
}

export interface BookingSlot {
  date: string;
  time: string;
  available: boolean;
}

export interface Vehicle {
  year: string;
  brand: string;
  model: string;
  displacement?: string;
}
