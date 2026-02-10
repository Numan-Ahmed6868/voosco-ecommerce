
import { Product, Testimonial } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Luminae Serum X',
    description: 'Advanced molecular beauty elixir with bioluminescent technology for instant radiance.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600',
    category: 'Beauty'
  },
  {
    id: '2',
    name: 'Hydra-Glow Complex',
    description: 'Cybernetic hydration formula that adapts to your skin unique moisture needs.',
    price: 64.50,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=600',
    category: 'Beauty'
  },
  {
    id: '3',
    name: 'Vortex Car Vac Pro',
    description: 'High-torque sonic suction technology. Wireless, compact, and effortlessly powerful.',
    price: 129.00,
    image: 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&q=80&w=600',
    category: 'Automotive'
  },
  {
    id: '4',
    name: 'Nano-Wall Brush',
    description: 'Precision bristles with electrostatic charge for a perfect, streak-free finish every time.',
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695ce6958?auto=format&fit=crop&q=80&w=600',
    category: 'Tools'
  },
  {
    id: '5',
    name: 'Ionic Hair Sculptor',
    description: 'Control the very atoms of your hair. Sleek design meets extreme heating efficiency.',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=600',
    category: 'Beauty'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Aria Chen',
    role: 'Cyber-Fashion Consultant',
    content: 'The Luminae Serum is beyond anything I have used. My skin literally glows in low light!',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=aria'
  },
  {
    id: '2',
    name: 'Marcus Thorne',
    role: 'Tech Enthusiast',
    content: 'The Vortex Car Vac makes cleaning my Tesla a joy. The suction power is unreal for its size.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=marcus'
  },
  {
    id: '3',
    name: 'Elena Vance',
    role: 'Interior Designer',
    content: 'Professional grade tools that look like they belong in a sci-fi movie. Voosco is the future.',
    rating: 4,
    avatar: 'https://i.pravatar.cc/150?u=elena'
  }
];

export const CONTACT_INFO = {
  email: 'Vooscollc@gmail.com',
  phone: '+1 347 669 9506',
  whatsapp: '13476699506'
};
