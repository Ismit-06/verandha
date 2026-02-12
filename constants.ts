import { MenuCategory, Review } from './types';

export const MENU_DATA: MenuCategory[] = [
  {
    id: 'coffee',
    label: 'Coffee',
    items: [
      { id: 'c1', name: 'Signature Flat White', description: 'Double ristretto, velvet textured milk.', price: '₹280' },
      { id: 'c2', name: 'Pour Over V60', description: 'Hand-brewed single origin. Fruity, floral notes.', price: '₹320' },
      { id: 'c3', name: 'Vietnamese Iced Coffee', description: 'Strong robusta, condensed milk, ice.', price: '₹300' },
      { id: 'c4', name: 'Cold Brew Tonic', description: 'Steeped 18 hours, tonic water, orange zest.', price: '₹340' },
    ]
  },
  {
    id: 'beverages',
    label: 'Beverages',
    items: [
      { id: 'b1', name: 'Matcha Latte', description: 'Ceremonial grade matcha, steamed oat milk.', price: '₹350' },
      { id: 'b2', name: 'Spiced Hot Chocolate', description: '70% dark chocolate, cinnamon, chili hint.', price: '₹320' },
      { id: 'b3', name: 'Hibiscus Iced Tea', description: 'Dried hibiscus petals, lime, honey.', price: '₹260' },
    ]
  },
  {
    id: 'desserts',
    label: 'Desserts',
    items: [
      { id: 'd1', name: 'Basque Cheesecake', description: 'Burnt top, creamy center, berry compote.', price: '₹380' },
      { id: 'd2', name: 'Dark Chocolate Tart', description: 'Sea salt ganache, almond crust.', price: '₹350' },
      { id: 'd3', name: 'Tiramisu', description: 'House espresso soaked ladyfingers, mascarpone.', price: '₹400' },
    ]
  },
  {
    id: 'food',
    label: 'Continental',
    items: [
      { id: 'f1', name: 'Smashed Avocado Toast', description: 'Sourdough, feta, pomegranate, dukkah.', price: '₹420' },
      { id: 'f2', name: 'Mushroom Risotto', description: 'Arborio rice, wild mushrooms, parmesan crisp.', price: '₹550' },
      { id: 'f3', name: 'Grilled Chicken Pesto', description: 'House basil pesto, roasted vegetables.', price: '₹520' },
    ]
  }
];

export const REVIEWS: Review[] = [
  { id: 1, name: "Aarav R.", rating: 5, text: "The best coffee in Vijayawada, hands down. The ambiance is unmatched.", date: "2 weeks ago" },
  { id: 2, name: "Sneha P.", rating: 5, text: "A sanctuary of calm. The pour-over selection is exquisite.", date: "1 month ago" },
  { id: 3, name: "Kiran M.", rating: 4, text: "Love the aesthetics and the cheesecake. Great place to work.", date: "3 months ago" }
];

// Curated images to match Verandah Coffee Roasters aesthetic (Earth tones, Greenery, Concrete, Wood)
export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80", // Bright, airy cafe interior
  story1: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", // Coffee beans/roasting
  story2: "https://images.unsplash.com/photo-1514432324607-a09d9b4a5819?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", // Pour over action
  ambience1: "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Clean minimal seating
  ambience2: "https://images.unsplash.com/photo-1596073419667-9d77d59f033f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Plants and coffee
  ambience3: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Texture/Coffee bag
  food1: "https://images.unsplash.com/photo-1554433607-66b5efe9d304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", // Avocado toast
  food2: "https://images.unsplash.com/photo-1563729768-6af7c46d66c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", // Cheesecake
  detail1: "https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", // Latte art
  exterior: "https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Outdoor vibe
  crowd: "https://images.unsplash.com/photo-1529335764857-3f1164d1cb24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // People/Community
  evening: "https://images.unsplash.com/photo-1442512595367-42732509d3a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", // Warm evening light
};

export const GALLERY_IMAGES = [
  { src: IMAGES.ambience1, title: "Main Lounge", span: "md:col-span-2 md:row-span-2" },
  { src: IMAGES.story2, title: "Manual Brew", span: "md:col-span-1 md:row-span-1" },
  { src: IMAGES.ambience2, title: "Greenery", span: "md:col-span-1 md:row-span-2" },
  { src: IMAGES.food1, title: "Avocado Toast", span: "md:col-span-1 md:row-span-1" },
  { src: IMAGES.exterior, title: "The Verandah", span: "md:col-span-2 md:row-span-1" },
  { src: IMAGES.detail1, title: "Signature Art", span: "md:col-span-1 md:row-span-1" },
  { src: IMAGES.food2, title: "Basque Cheesecake", span: "md:col-span-1 md:row-span-1" },
  { src: IMAGES.story1, title: "Roasting Process", span: "md:col-span-2 md:row-span-1" },
  { src: IMAGES.crowd, title: "Community", span: "md:col-span-1 md:row-span-2" },
  { src: IMAGES.evening, title: "Evening Calm", span: "md:col-span-1 md:row-span-1" },
  { src: IMAGES.ambience3, title: "Details", span: "md:col-span-2 md:row-span-1" },
];