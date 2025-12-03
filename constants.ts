import { Route, Testimonial } from './types';

export const ROUTES: Route[] = [
  {
    id: 'namkhana-bakkhali',
    from: 'Namkhana Station',
    to: 'Bakkhali Beach',
    price: 400,
    duration: '45 mins',
    image: 'https://picsum.photos/800/600?random=101',
    description: 'Scenic ride through the coastal roads directly to the main Bakkhali beach point.'
  },
  {
    id: 'namkhana-mousuni',
    from: 'Namkhana Station',
    to: 'Mousuni Island (Gateway)',
    price: 650,
    duration: '1 hr 15 mins',
    image: 'https://picsum.photos/800/600?random=102',
    description: 'Adventure ride to the ferry point for Mousuni Island camping experience.'
  },
  {
    id: 'bakkhali-henry',
    from: 'Bakkhali',
    to: 'Henry Island',
    price: 250,
    duration: '30 mins',
    image: 'https://picsum.photos/800/600?random=103',
    description: 'Short trip to explore the mangroves and fisheries of Henry Island.'
  }
];

export const SLIDER_IMAGES = [
  {
    url: 'https://picsum.photos/1920/1080?random=1',
    title: 'Welcome to Sundarbans Gateway',
    subtitle: 'Start your journey from Namkhana with comfort.'
  },
  {
    url: 'https://picsum.photos/1920/1080?random=2',
    title: 'Explore Bakkhali Beach',
    subtitle: 'Safe and reliable Toto services to the coast.'
  },
  {
    url: 'https://picsum.photos/1920/1080?random=3',
    title: 'Camping in Mousuni',
    subtitle: 'We take you to the hidden gems of Bengal.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Amit Roy",
    role: "Traveler from Kolkata",
    text: "Khub sundor service! The driver was waiting at Namkhana station. Very polite and the Toto was clean.",
    rating: 5,
    avatar: "https://picsum.photos/100/100?random=50"
  },
  {
    id: 2,
    name: "Sneha Das",
    role: "Solo Traveler",
    text: "Safe journey to Mousuni Island point. Fixed rates, no bargaining hassle. Highly recommended.",
    rating: 5,
    avatar: "https://picsum.photos/100/100?random=51"
  },
  {
    id: 3,
    name: "Rahul & Priya",
    role: "Couple",
    text: "We booked a round trip to Henry Island. Excellent experience. The booking website made it so easy.",
    rating: 4,
    avatar: "https://picsum.photos/100/100?random=52"
  }
];