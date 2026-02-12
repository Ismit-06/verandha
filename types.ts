export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  tags?: string[];
  image?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  date: string;
}

export enum PageState {
  IDLE,
  LOADING,
  SUCCESS,
  ERROR
}