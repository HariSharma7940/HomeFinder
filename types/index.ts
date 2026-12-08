export type PropertyType = "House" | "Apartment" | "Villa";

export interface Agent {
  company: string;
  representative: string;
  phone: string;
}

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  location: string;
  description: string; // short, shown on the card
  fullDescription: string; // long, shown on the detail page
  beds: number;
  baths: number;
  area: number; // sq.ft
  parking: number;
  price: number; // NPR
  image: string; // card cover
  images: string[]; // gallery
  features: string[];
  nearby: string[];
  agent: Agent;
  isNew: boolean;
  video?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  tag: string;
  read: boolean;
}