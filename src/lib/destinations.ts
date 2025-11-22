import placeholderData from './placeholder-images.json';

export type Destination = {
  id: string;
  slug: string;
  name: string;
  location: string;
  description: string;
  price: number;
  itinerary: { day: number; title: string; description: string }[];
  hotel: { name: string; description: string };
  imageId: string;
  originalPrice: number;
  discount: number;
  image?: { imageUrl: string; description: string; imageHint: string };
};

const destinationsData: Omit<Destination, 'itinerary'>[] = [
  {
    id: '1',
    slug: 'anantara-kihavah-maldives',
    name: 'Anantara Kihavah',
    location: 'Maldives',
    description: 'Sanctuary of pristine beaches and turquoise waters with underwater dining.',
    price: 3150,
    originalPrice: 4500,
    discount: 30,
    hotel: {
      name: 'Anantara Kihavah',
      description: 'Ultra-luxury overwater resort with underwater spa'
    },
    imageId: 'maldives-resort'
  },
  {
    id: '2',
    slug: 'anantara-golden-triangle',
    name: 'Anantara Golden Triangle',
    location: 'Thailand',
    description: 'Ridge resort overlooking Thailand, Myanmar and Laos with elephant sanctuary.',
    price: 1225,
    originalPrice: 1750,
    discount: 30,
    hotel: {
      name: 'Anantara Golden Triangle',
      description: 'Luxury resort with elephant sanctuary access'
    },
    imageId: 'thailand-temple'
  },
  {
    id: '3',
    slug: 'al-baleed-resort-salalah',
    name: 'Al Baleed Resort Salalah',
    location: 'Oman',
    description: 'Luxurious retreat on Omani coast with ancient ruins and beaches.',
    price: 2100,
    originalPrice: 3000,
    discount: 30,
    hotel: {
      name: 'Al Baleed Resort',
      description: 'Beachfront luxury with Omani heritage'
    },
    imageId: 'oman-desert'
  },
  {
    id: '4',
    slug: 'anantara-palazzo-naiadi',
    name: 'Anantara Palazzo Naiadi',
    location: 'Rome, Italy',
    description: 'Neoclassical masterpiece in the heart of Rome overlooking historic plaza.',
    price: 2310,
    originalPrice: 3300,
    discount: 30,
    hotel: {
      name: 'Palazzo Naiadi',
      description: 'Historic luxury with Rome views'
    },
    imageId: 'venice-canal'
  },
  {
    id: '5',
    slug: 'anantara-vilamoura',
    name: 'Anantara Vilamoura Algarve',
    location: 'Portugal',
    description: 'Serene Algarve resort overlooking championship golf course.',
    price: 1540,
    originalPrice: 2200,
    discount: 30,
    hotel: {
      name: 'Anantara Vilamoura',
      description: 'Championship golf resort'
    },
    imageId: 'lisbon-street'
  },
  {
    id: '6',
    slug: 'serengeti-safari',
    name: 'Serengeti Safari',
    location: 'Tanzania',
    description: 'Exclusive safari with Great Migration viewing and luxury tented camps.',
    price: 3360,
    originalPrice: 4800,
    discount: 30,
    hotel: {
      name: 'Serengeti Camp',
      description: 'Luxury tented accommodations'
    },
    imageId: 'serengeti-safari'
  },
  {
    id: '7',
    slug: 'anantara-rasananda',
    name: 'Anantara Rasananda Koh Phangan',
    location: 'Koh Phangan, Thailand',
    description: 'Beachfront luxury with private beach and world-class wellness.',
    price: 2380,
    originalPrice: 3400,
    discount: 30,
    hotel: {
      name: 'Rasananda',
      description: 'Beachfront with wellness programs'
    },
    imageId: 'thailand-temple'
  },
  {
    id: '8',
    slug: 'anantara-hua-hin',
    name: 'Anantara Hua Hin',
    location: 'Hua Hin, Thailand',
    description: 'Royal-inspired beachfront resort with Thai elegance.',
    price: 1610,
    originalPrice: 2300,
    discount: 30,
    hotel: {
      name: 'Hua Hin Resort',
      description: 'Royal-inspired with Thai culture'
    },
    imageId: 'thailand-temple'
  },
  {
    id: '9',
    slug: 'anantara-riverside-bangkok',
    name: 'Anantara Riverside Bangkok',
    location: 'Bangkok, Thailand',
    description: 'Riverside luxury in heart of Bangkok with Chao Phraya views.',
    price: 1400,
    originalPrice: 2000,
    discount: 30,
    hotel: {
      name: 'Riverside Bangkok',
      description: 'Luxury with Chao Phraya views'
    },
    imageId: 'thailand-temple'
  },
  {
    id: '10',
    slug: 'anantara-bophut',
    name: 'Anantara Bophut Koh Samui',
    location: 'Koh Samui, Thailand',
    description: 'Boutique luxury on tropical island with modern Thai design.',
    price: 2100,
    originalPrice: 3000,
    discount: 30,
    hotel: {
      name: 'Bophut',
      description: 'Boutique with Thai design'
    },
    imageId: 'thailand-temple'
  },
  {
    id: '11',
    slug: 'anantara-mai-khao',
    name: 'Anantara Mai Khao Phuket',
    location: 'Phuket, Thailand',
    description: 'Beachfront paradise with private beach and culinary excellence.',
    price: 1820,
    originalPrice: 2600,
    discount: 30,
    hotel: {
      name: 'Mai Khao',
      description: 'Beachfront resort'
    },
    imageId: 'thailand-temple'
  },
  {
    id: '12',
    slug: 'anantara-siam-bangkok',
    name: 'Anantara Siam Bangkok',
    location: 'Bangkok, Thailand',
    description: 'Urban luxury in heart of Bangkok with traditional Thai hospitality.',
    price: 1330,
    originalPrice: 1900,
    discount: 30,
    hotel: {
      name: 'Siam Bangkok',
      description: 'Urban luxury with Thai heritage'
    },
    imageId: 'thailand-temple'
  }
];

const itineraries = {
  '1': [
    { day: 1, title: 'Arrival & Underwater Dinner', description: 'Arrive at your overwater villa and enjoy a spectacular dinner at the underwater restaurant.' },
    { day: 2, title: 'Private Yacht Excursion', description: 'Explore the atoll on a private yacht, with opportunities for snorkeling and dolphin watching.' },
    { day: 3, title: 'Observatory & Spa', description: 'Spend the day relaxing at the spa, followed by an evening of stargazing at the overwater observatory.' },
    { day: 4, title: 'Cooking Class & Leisure', description: 'Learn the secrets of Maldivian cuisine with a private cooking class and enjoy the afternoon at your leisure.' },
    { day: 5, title: 'Departure', description: 'Enjoy a final breakfast before your departure.' }
  ],
  '2': [
    { day: 1, title: 'Arrival & Jungle Welcome', description: 'Settle into your luxurious room and enjoy the stunning views of three countries.' },
    { day: 2, title: 'Walking with Giants', description: 'Join the elephants and their mahouts for a walk through the jungle, learning about their lives.' },
    { day: 3, title: 'Golden Triangle Discovery', description: 'Take a longtail boat trip along the Mekong River to where Thailand, Myanmar, and Laos meet.' },
    { day: 4, title: 'Spa & Relaxation', description: 'Indulge in a traditional Thai spa treatment and relax by the infinity pool.' },
    { day: 5, title: 'Departure', description: 'Enjoy a final breakfast before your journey onwards.' }
  ],
  '3': [
      { day: 1, title: 'Arrival in Salalah', description: 'Arrive at Al Baleed Resort and settle into your luxurious villa.' },
      { day: 2, title: 'Wadi Darbat & Mountains', description: 'Explore the stunning natural beauty of Wadi Darbat and the surrounding mountains.' },
      { day: 3, title: 'Ancient City of Sumhuram', description: 'Visit the UNESCO World Heritage site of the ancient city of Sumhuram.' },
      { day: 4, title: 'Relax and Rejuvenate', description: 'Enjoy a relaxing day at the beach or indulge in a spa treatment.' },
      { day: 5, title: 'Departure', description: 'Depart from Salalah with unforgettable memories.' }
  ],
  '4': [
      { day: 1, title: 'Arrival in Rome', description: 'Arrive at the historic Anantara Palazzo Naiadi and take a stroll around the Piazza della Repubblica.' },
      { day: 2, title: 'Ancient Rome Exploration', description: 'Discover the Colosseum, Roman Forum, and Palatine Hill with a private guide.' },
      { day: 3, title: 'Vatican City Visit', description: 'Explore St. Peter\'s Basilica, the Vatican Museums, and the Sistine Chapel.' },
      { day: 4, title: 'Art and Cuisine', description: 'Visit the Borghese Gallery and enjoy an authentic Roman cooking class.' },
      { day: 5, title: 'Departure', description: 'Enjoy a final Italian coffee before departing from Rome.' }
  ],
  '5': [
      { day: 1, title: 'Arrival in the Algarve', description: 'Check into the Anantara Vilamoura and enjoy the views of the golf course.' },
      { day: 2, title: 'Golf and Spa', description: 'Play a round of golf on the championship course, followed by a relaxing spa treatment.' },
      { day: 3, title: 'Coastal Exploration', description: 'Discover the stunning cliffs and beaches of the Algarve coast.' },
      { day: 4, title: 'Loulé Market Visit', description: 'Explore the vibrant Loulé Market and discover local crafts and produce.' },
      { day: 5, title: 'Departure', description: 'Depart from the Algarve with lasting memories.' }
  ],
  '6': [
      { day: 1, title: 'Arrival in the Serengeti', description: 'Fly into the heart of the Serengeti and transfer to your luxury tented camp.' },
      { day: 2, title: 'The Great Migration', description: 'Witness the incredible spectacle of the Great Migration with a full-day game drive.' },
      { day: 3, title: 'Hot Air Balloon Safari', description: 'Experience the Serengeti from above with a sunrise hot air balloon safari.' },
      { day: 4, title: 'Maasai Village Visit', description: 'Visit a local Maasai village and learn about their culture and traditions.' },
      { day: 5, title: 'Departure', description: 'Enjoy a final game drive before your flight out of the Serengeti.' }
  ],
  '7': [
      { day: 1, title: 'Arrival in Koh Phangan', description: 'Arrive at Anantara Rasananda and relax on the pristine beachfront.' },
      { day: 2, title: 'Island Wellness Retreat', description: 'Indulge in a day of wellness with yoga, meditation, and spa treatments.' },
      { day: 3, title: 'Ang Thong Marine Park', description: 'Explore the stunning Ang Thong Marine Park by speedboat, with snorkeling and kayaking.' },
      { day: 4, title: 'Sunset and Dining', description: 'Enjoy a private sunset cruise followed by a romantic dinner on the beach.' },
      { day: 5, title: 'Departure', description: 'Depart from Koh Phangan feeling refreshed and rejuvenated.' }
  ],
  '8': [
      { day: 1, title: 'Arrival in Hua Hin', description: 'Check into the royal-inspired Anantara Hua Hin and enjoy the beachfront setting.' },
      { day: 2, title: 'Muay Thai & Spa', description: 'Learn the art of Muay Thai with a private lesson, followed by a relaxing spa treatment.' },
      { day: 3, title: 'Hua Hin Night Market', description: 'Explore the vibrant Hua Hin Night Market and sample local street food.' },
      { day: 4, title: 'Vineyard Visit', description: 'Visit a local vineyard for a wine tasting and tour of the estate.' },
      { day: 5, title: 'Departure', description: 'Enjoy a final breakfast before departing from Hua Hin.' }
  ],
  '9': [
      { day: 1, title: 'Arrival in Bangkok', description: 'Arrive at the Anantara Riverside and enjoy stunning views of the Chao Phraya River.' },
      { day: 2, title: 'Grand Palace & Temples', description: 'Explore the magnificent Grand Palace and the city\'s most important temples.' },
      { day: 3, title: 'Chao Phraya River Cruise', description: 'Take a dinner cruise along the Chao Phraya River and see the city by night.' },
      { day: 4, title: 'Thai Cooking Class', description: 'Learn the secrets of Thai cuisine with a hands-on cooking class.' },
      { day: 5, title: 'Departure', description: 'Depart from Bangkok with wonderful memories.' }
  ],
  '10': [
      { day: 1, title: 'Arrival in Koh Samui', description: 'Settle into your boutique villa at Anantara Bophut.' },
      { day: 2, title: 'Fisherman\'s Village', description: 'Explore the charming Fisherman\'s Village with its shops and restaurants.' },
      { day: 3, title: 'Island Hopping Adventure', description: 'Take a boat trip to explore the nearby islands of Koh Tao and Koh Nang Yuan.' },
      { day: 4, title: 'Sunset Cruise', description: 'Enjoy a romantic sunset cruise with cocktails and canapés.' },
      { day: 5, title: 'Departure', description: 'Depart from Koh Samui.' }
  ],
  '11': [
      { day: 1, title: 'Arrival in Phuket', description: 'Arrive at Anantara Mai Khao and relax in your private pool villa.' },
      { day: 2, title: 'Phang Nga Bay', description: 'Explore the iconic limestone karsts of Phang Nga Bay, including James Bond Island.' },
      { day: 3, title: 'Old Phuket Town', description: 'Discover the Sino-Portuguese architecture and vibrant street art of Old Phuket Town.' },
      { day: 4, title: 'Beach and Water Sports', description: 'Enjoy a day of relaxation on Mai Khao beach or try some water sports.' },
      { day: 5, title: 'Departure', description: 'Depart from Phuket.' }
  ],
  '12': [
      { day: 1, title: 'Arrival in Bangkok', description: 'Check into the luxurious Anantara Siam Bangkok in the heart of the city.' },
      { day: 2, title: 'Shopping and Culture', description: 'Explore the luxury malls of Siam and the nearby cultural attractions.' },
      { day: 3, title: 'Jim Thompson House', description: 'Visit the historic Jim Thompson House and learn about Thai silk.' },
      { day: 4, title: 'World-Class Spa', description: 'Indulge in a treatment at the hotel\'s award-winning spa.' },
      { day: 5, title: 'Departure', description: 'Depart from Bangkok.' }
  ]
};

const destinations: Destination[] = destinationsData.map(d => ({
  ...d,
  itinerary: itineraries[d.id as keyof typeof itineraries]
}));

export function getDestinations(): Destination[] {
  return destinations.map((d) => ({
    ...d,
    image: placeholderData.placeholderImages.find(p => p.id === d.imageId)
  }));
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  const destination = destinations.find((d) => d.slug === slug);
  if (!destination) {
    return undefined;
  }
  return {
    ...destination,
    image: placeholderData.placeholderImages.find(p => p.id === destination.imageId)
  };
}
