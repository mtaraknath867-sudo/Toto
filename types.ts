export interface Route {
  id: string;
  from: string;
  to: string;
  price: number;
  duration: string;
  image: string;
  description: string;
}

export interface BookingDetails {
  routeId: string;
  date: string;
  passengers: number;
  name: string;
  phone: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
  avatar: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}