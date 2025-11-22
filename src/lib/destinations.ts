import placeholderData from './placeholder-images.json';

export type Destination = {
  id: string;
  slug: string;
  name: string;
  location: string;
  description: string;
  price: number;
  itinerary: { day: number; title: string; description: string }[];
  hotel: {
    name: string;
    description: string;
  };
  imageId: string;
};

const destinations: Destination[] = [
  {
    id: '1',
    slug: 'anantara-kihavah-maldives',
    name: 'Anantara Kihavah',
    location: 'Maldives',
    description: 'A sanctuary of pristine beaches and turquoise waters. Discover underwater dining, overwater villas, and unparalleled luxury in the heart of the Indian Ocean.',
    price: 7500,
    itinerary: [
      { day: 1, title: 'Arrival in Paradise', description: 'Arrive at Velana International Airport and take a scenic seaplane transfer to the resort. Settle into your overwater villa and enjoy a sunset cocktail.' },
      { day: 2, title: 'Underwater Wonders', description: 'Snorkel in the vibrant house reef, followed by a once-in-a-lifetime dining experience at the SEA underwater restaurant.' },
      { day: 3, title: 'Stargazing and Relaxation', description: 'Indulge in a spa treatment at the Anantara Spa. In the evening, enjoy a private stargazing session at the overwater observatory.' },
      { day: 4, title: 'Dolphin Cruise', description: 'Embark on a luxury yacht for a dolphin-watching cruise at sunset.' },
      { day: 5, title: 'Departure', description: 'Enjoy a final breakfast overlooking the ocean before your seaplane transfer back to the airport.' },
    ],
    hotel: {
      name: 'Anantara Kihavah Maldives Villas',
      description: 'An idyllic private island with 80 beach and overwater pool villas and residences. Home to the world\'s first underwater wine cellar and restaurant.'
    },
    imageId: 'maldives-resort',
  },
  {
    id: '2',
    slug: 'anantara-golden-triangle-thailand',
    name: 'Anantara Golden Triangle',
    location: 'Thailand',
    description: 'Perched on a ridge overlooking the hills of Thailand, Myanmar and Laos. Interact with elephants in their natural habitat and explore the rich culture of the region.',
    price: 4800,
    itinerary: [
      { day: 1, title: 'Jungle Arrival', description: 'Arrive at Chiang Rai and transfer to the resort. Settle in and enjoy panoramic views of the Golden Triangle.' },
      { day: 2, title: 'Walking with Giants', description: 'Join the Walking with Giants experience, an unforgettable journey with rescued elephants and their mahouts through the jungle.' },
      { day: 3, title: 'Culture & Cuisine', description: 'Take a longtail boat trip along the Mekong River and visit local markets. In the evening, join a Thai cooking class.' },
      { day: 4, title: 'Departure', description: 'Enjoy a final morning in the tranquil jungle setting before your departure.' },
    ],
    hotel: {
      name: 'Anantara Golden Triangle Elephant Camp & Resort',
      description: 'A unique resort offering all-inclusive discovery packages. Famous for its elephant camp and stunning three-country views.'
    },
    imageId: 'thailand-temple',
  },
  {
    id: '3',
    slug: 'al-baleed-resort-salalah-oman',
    name: 'Al Baleed Resort Salalah',
    location: 'Oman',
    description: 'A luxurious retreat on the stunning coast of southern Oman. Explore ancient ruins, lush wadis, and pristine beaches, all while enjoying five-star service.',
    price: 3500,
    itinerary: [
      { day: 1, title: 'Coastal Welcome', description: 'Arrive in Salalah and check into your beachfront villa. Relax by your private pool or on the white sand beach.' },
      { day: 2, title: 'Frankincense Trail', description: 'Explore the ancient history of the frankincense trade with a visit to the Al Baleed Archaeological Park, a UNESCO World Heritage site.' },
      { day: 3, title: 'Desert Oasis', description: 'Take a 4x4 excursion to the Rub\' al Khali (Empty Quarter) desert and visit the lush Wadi Darbat.' },
      { day: 4, title: 'Marine Life', description: 'Go snorkeling or diving to discover the rich marine biodiversity of the Arabian Sea.' },
      { day: 5, title: 'Farewell Arabia', description: 'Enjoy a final Omani breakfast before your transfer to the airport.' },
    ],
    hotel: {
      name: 'Al Baleed Resort Salalah by Anantara',
      description: 'The first and only luxury pool villa resort in Salalah, located between a private beach and a freshwater lagoon.'
    },
    imageId: 'oman-desert',
  },
  {
    id: '4',
    slug: 'anantara-palazzo-naiadi-rome',
    name: 'Anantara Palazzo Naiadi',
    location: 'Rome, Italy',
    description: 'A neoclassical masterpiece in the heart of the Eternal City. Overlooking the Piazza della Repubblica, this hotel is a gateway to Roman history and la dolce vita.',
    price: 6200,
    itinerary: [
      { day: 1, title: 'Benvenuti a Roma', description: 'Arrive in Rome and check into the magnificent Palazzo Naiadi. Take a leisurely stroll to the Trevi Fountain.' },
      { day: 2, title: 'Ancient Wonders', description: 'Enjoy a private guided tour of the Colosseum, Roman Forum, and Palatine Hill.' },
      { day: 3, title: 'Vatican City & Art', description: 'Explore the Vatican Museums, Sistine Chapel, and St. Peter\'s Basilica with an expert guide.' },
      { day: 4, title: 'Culinary Delights', description: 'Participate in a gourmet pasta-making class followed by a wine tasting session.' },
      { day: 5, title: 'Arrivederci Roma', description: 'Enjoy a rooftop breakfast with panoramic city views before your departure.' },
    ],
    hotel: {
      name: 'Anantara Palazzo Naiadi Rome Hotel',
      description: 'A grand 19th-century building with a rich history, featuring a rooftop terrace with a pool, and suspended glass floors revealing ancient Diocletian ruins.'
    },
    imageId: 'venice-canal', // Using venice as a proxy for italian city
  },
  {
    id: '5',
    slug: 'anantara-vilamoura-algarve-portugal',
    name: 'Anantara Vilamoura Algarve',
    location: 'Portugal',
    description: 'A serene retreat in the glamorous Algarve region. Overlooking a championship golf course, this resort offers a tranquil escape with easy access to beaches and marinas.',
    price: 4100,
    itinerary: [
        { day: 1, title: 'Algarve Arrival', description: 'Arrive at Faro Airport and transfer to the resort. Enjoy a welcome drink and views of the golf course.' },
        { day: 2, title: 'Cliffs and Beaches', description: 'Explore the stunning Algarve coastline, from the dramatic cliffs of Ponta da Piedade to the golden sands of Falésia Beach.' },
        { day: 3, title: 'Gourmet Portugal', description: 'Experience a signature Spice Spoons cooking class, focusing on fresh seafood and local ingredients. Enjoy a tasting at a local winery.' },
        { day: 4, title: 'Vilamoura Marina', description: 'Spend the evening at the chic Vilamoura Marina, enjoying dinner at a waterfront restaurant.' },
        { day: 5, title: 'Departure', description: 'Enjoy a final Portuguese breakfast before heading to the airport.' },
    ],
    hotel: {
      name: 'Anantara Vilamoura Algarve Resort',
      description: 'A luxurious resort offering a tranquil haven for families and couples, with stunning pools, a world-class spa, and exceptional dining.'
    },
    imageId: 'lisbon-street', // Using lisbon as a proxy for portugal city
  },
  {
    id: '6',
    slug: 'serengeti-safari-adventure',
    name: 'Serengeti Safari',
    location: 'Tanzania',
    description: 'Experience the raw beauty of the Serengeti on an exclusive safari. Witness the Great Migration and stay in luxurious tented camps under the vast African sky.',
    price: 8900,
    itinerary: [
      { day: 1, title: 'Karibu Tanzania', description: 'Arrive at Kilimanjaro International Airport and take a bush flight into the heart of the Serengeti. Check into your luxury tented camp.' },
      { day: 2, title: 'The Great Migration', description: 'Spend a full day on a game drive tracking the massive herds of wildebeest and zebra. Enjoy a picnic lunch in the bush.' },
      { day: 3, title: 'Hot Air Balloon Safari', description: 'Experience a breathtaking sunrise hot air balloon safari over the Serengeti plains, followed by a champagne breakfast.' },
      { day: 4, title: 'Big Cat Country', description: 'Focus on tracking lions, leopards, and cheetahs with your expert guide in the Seronera Valley.' },
      { day: 5, title: 'Farewell, Africa', description: 'Enjoy one last morning game drive before your flight back to Arusha for your departure.' },
    ],
    hotel: {
      name: 'Anantara Serengeti Tented Camp (Conceptual)',
      description: 'An imagined luxury tented camp offering an intimate connection with nature without sacrificing comfort. Featuring plunge pools and private butler service.'
    },
    imageId: 'serengeti-safari',
  }
];

export function getDestinations() {
  return destinations.map(d => ({
    ...d,
    image: placeholderData.placeholderImages.find(p => p.id === d.imageId)
  }));
}

export function getDestinationBySlug(slug: string) {
  const destination = destinations.find(d => d.slug === slug);
  if (!destination) {
    return null;
  }
  return {
    ...destination,
    image: placeholderData.placeholderImages.find(p => p.id === destination.imageId)
  };
}
