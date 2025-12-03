export interface City {
  id: number;
  province: string;
  name: string;
}

export interface Package {
  id: number;
  name: string;
  price: number;
  description: string;
}

export interface TypeFG {
  id: number;
  name: string;
  description: string;
}

export interface Photographer {
  id: number;
  name: string;
  phone: string | null;
  email: string;
  bio: string | null;
  photo_url: string | null;
  qris: string | null;
  status: string;
  city: City | null;
  type: TypeFG | null;
  package: Package | null;
  created_at: string;
  updated_at: string;
}