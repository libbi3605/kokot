
import placeholderData from './placeholder-images.json';

export type FlightOption = {
  class: 'Economy' | 'Business';
  price: number;
  originalPrice: number;
  features: string[];
};

export type RoomOption = {
  type: string;
  priceModifier: number; // This will be an addition to the base price per night
  description: string;
};


export type Destination = {
  id: string;
  slug: string;
  name: string;
  location: string;
  description: string;
  price: number; // Price for Hotel & Package only
  itinerary: { day: number; title: string; description: string }[];
  hotel: { name: string; description: string };
  imageId: string;
  originalPrice: number; // Original Price for Hotel & Package
  discount: number;
  flightOptions: FlightOption[];
  roomOptions: RoomOption[];
  image?: { imageUrl: string; description: string; imageHint: string };
};

const destinationsData: Omit<Destination, 'itinerary' | 'image'>[] = [
    // Asia
    // Thailand
    {
      id: '1',
      slug: 'anantara-riverside-bangkok-resort',
      name: 'Anantara Riverside Bangkok Resort',
      location: 'Bangkok, Thailand',
      description: 'A riverside urban oasis in tropical gardens offering a serene escape. With 376 rooms, price range from $145-376. Perfect for couples and families.',
      price: 5200,
      originalPrice: 6500,
      discount: 20,
      hotel: { name: 'Anantara Riverside Bangkok', description: 'Riverside luxury with Chao Phraya views' },
      imageId: 'bangkok-riverside',
      flightOptions: [
        { class: 'Economy', price: 950, originalPrice: 1200, features: ['Comfortable seating', 'In-flight meals'] },
        { class: 'Business', price: 2800, originalPrice: 3500, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
      ],
      roomOptions: [
        { type: 'Deluxe Room', priceModifier: 0, description: 'Standard luxury with city views.' },
        { type: 'River View Suite', priceModifier: 150, description: 'Spacious suite with stunning river views.' },
        { type: 'Family Suite', priceModifier: 250, description: 'Two-bedroom suite perfect for families.' },
      ]
    },
    {
      id: '2',
      slug: 'anantara-siam-bangkok-hotel',
      name: 'Anantara Siam Bangkok Hotel',
      location: 'Bangkok, Thailand',
      description: 'An iconic city hotel with 354 rooms, featuring traditional Thai décor and unparalleled luxury in the heart of Bangkok. Price range from $237-546.',
      price: 5800,
      originalPrice: 7250,
      discount: 20,
      hotel: { name: 'Anantara Siam Bangkok', description: 'Urban luxury with Thai heritage' },
      imageId: 'bangkok-hotel',
      flightOptions: [
        { class: 'Economy', price: 950, originalPrice: 1200, features: ['Comfortable seating', 'In-flight meals'] },
        { class: 'Business', price: 2800, originalPrice: 3500, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
      ],
      roomOptions: [
        { type: 'Premier Room', priceModifier: 0, description: 'Elegant room with city views.' },
        { type: 'Kasara Club Room', priceModifier: 200, description: 'Exclusive club lounge access and benefits.' },
        { type: 'One-Bedroom Suite', priceModifier: 400, description: 'Spacious living area and premium amenities.' },
      ]
    },
    {
      id: '3',
      slug: 'loy-pela-voyages',
      name: 'Loy Pela Voyages',
      location: 'Chao Phraya River, Thailand',
      description: 'A boutique rice barge cruise along the historic Chao Phraya River, offering an intimate and luxurious journey.',
      price: 7500,
      originalPrice: 9375,
      discount: 20,
      hotel: { name: 'Loy Pela Voyages', description: 'Boutique rice barge cruise' },
      imageId: 'chao-phraya-cruise',
      flightOptions: [
        { class: 'Economy', price: 950, originalPrice: 1200, features: ['Comfortable seating', 'In-flight meals'] },
        { class: 'Business', price: 2800, originalPrice: 3500, features: ['Lie-flat-seats', 'Gourmet dining', 'Lounge access'] }
      ],
      roomOptions: [
        { type: 'Dream Stateroom', priceModifier: 0, description: 'Luxurious cabin with full amenities.' },
        { type: 'Grand Stateroom', priceModifier: 500, description: 'Larger cabin with private balcony.' },
      ]
    },
    {
      id: '4',
      slug: 'anantara-chiang-mai-resort',
      name: 'Anantara Chiang Mai Resort',
      location: 'Chiang Mai, Thailand',
      description: 'A central riverfront resort with 86 rooms perfect for historic and culinary adventures in Northern Thailand. Price range from $409-1095.',
      price: 5500,
      originalPrice: 6875,
      discount: 20,
      hotel: { name: 'Anantara Chiang Mai', description: 'Central riverfront luxury' },
      imageId: 'chiang-mai-riverfront',
      flightOptions: [
        { class: 'Economy', price: 1050, originalPrice: 1300, features: ['Comfortable seating', 'In-flight meals'] },
        { class: 'Business', price: 3200, originalPrice: 4000, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
      ],
      roomOptions: [
        { type: 'Deluxe Garden View', priceModifier: 0, description: 'Comfortable room overlooking lush gardens.' },
        { type: 'Kasara River View Suite', priceModifier: 300, description: 'Suite with river views and club benefits.' },
      ]
    },
    {
      id: '5',
      slug: 'anantara-golden-triangle-elephant-camp',
      name: 'Anantara Golden Triangle Elephant Camp & Resort',
      location: 'Chiang Rai, Thailand',
      description: 'A jungle ridge resort offering immersive nature experiences with rescued elephants. Price range from $1297-4099. A truly unique adventure.',
      price: 8000,
      originalPrice: 10000,
      discount: 20,
      hotel: { name: 'Anantara Golden Triangle', description: 'Jungle resort with elephant sanctuary' },
      imageId: 'golden-triangle-elephants',
      flightOptions: [
        { class: 'Economy', price: 1100, originalPrice: 1400, features: ['Comfortable seating', 'In-flight meals'] },
        { class: 'Business', price: 3500, originalPrice: 4400, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
      ],
      roomOptions: [
        { type: 'Three Country View Suite', priceModifier: 0, description: 'Suite with views of three countries.' },
        { type: 'Jungle Bubble Lodge', priceModifier: 1000, description: 'Unique transparent bubble for stargazing.' },
      ]
    },
    {
      id: '6',
      slug: 'anantara-hua-hin-resort',
      name: 'Anantara Hua Hin Resort',
      location: 'Hua Hin, Thailand',
      description: 'A beachfront sanctuary with 190 rooms, blending traditional Thai village design with lush tropical gardens. Price range from $170-504.',
      price: 5300,
      originalPrice: 6625,
      discount: 20,
      hotel: { name: 'Anantara Hua Hin', description: 'Thai village design on the beach' },
      imageId: 'hua-hin-beach',
      flightOptions: [
        { class: 'Economy', price: 980, originalPrice: 1225, features: ['Comfortable seating', 'In-flight meals'] },
        { class: 'Business', price: 2900, originalPrice: 3625, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
      ],
       roomOptions: [
        { type: 'Premium Garden View', priceModifier: 0, description: 'Spacious room with garden views.' },
        { type: 'Lagoon Access Suite', priceModifier: 200, description: 'Direct access to the resort\'s lagoon pool.' },
      ]
    },
    {
      id: '7',
      slug: 'anantara-layan-phuket-resort',
      name: 'Anantara Layan Phuket Resort',
      location: 'Phuket, Thailand',
      description: 'A tranquil hideaway on a secluded cove with luxurious pool villas and stunning Andaman Sea views.',
      price: 7200,
      originalPrice: 9000,
      discount: 20,
      hotel: { name: 'Anantara Layan Phuket', description: 'Secluded cove with pool villas' },
      imageId: 'phuket-cove',
      flightOptions: [
        { class: 'Economy', price: 1000, originalPrice: 1250, features: ['Comfortable seating', 'In-flight meals'] },
        { class: 'Business', price: 3000, originalPrice: 3800, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
      ],
       roomOptions: [
        { type: 'Layan Suite', priceModifier: 0, description: 'Elegant suite with modern amenities.' },
        { type: 'Beachfront Pool Villa', priceModifier: 500, description: 'Direct beach access and private pool.' },
      ]
    },
    {
        id: '8',
        slug: 'anantara-mai-khao-phuket-villas',
        name: 'Anantara Mai Khao Phuket Villas',
        location: 'Phuket, Thailand',
        description: 'Luxurious private pool villas on a pristine beachfront, conveniently located near the airport for a seamless arrival.',
        price: 6800,
        originalPrice: 8500,
        discount: 20,
        hotel: { name: 'Anantara Mai Khao', description: 'Private pool villas on the beach' },
        imageId: 'phuket-villas',
        flightOptions: [
            { class: 'Economy', price: 1000, originalPrice: 1250, features: ['Comfortable seating', 'In-flight meals'] },
            { class: 'Business', price: 3000, originalPrice: 3800, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
        ],
        roomOptions: [
            { type: 'Pool Villa', priceModifier: 0, description: 'Luxurious villa with a private pool.' },
            { type: 'Lagoon Pool Villa', priceModifier: 200, description: 'Villa with direct access to the lagoon.' },
        ]
    },
    {
        id: '12',
        slug: 'anantara-bophut-koh-samui-resort',
        name: 'Anantara Bophut Koh Samui Resort',
        location: 'Koh Samui, Thailand',
        description: 'A chic beachfront resort offering a wide array of water sports and easy access to Fisherman\'s Village.',
        price: 6500,
        originalPrice: 8125,
        discount: 20,
        hotel: { name: 'Anantara Bophut', description: 'Chic resort with water sports' },
        imageId: 'koh-samui-bophut',
        flightOptions: [
            { class: 'Economy', price: 1150, originalPrice: 1450, features: ['Comfortable seating', 'In-flight meals'] },
            { class: 'Business', price: 3400, originalPrice: 4200, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
        ],
        roomOptions: [
            { type: 'Garden View Suite', priceModifier: 0, description: 'Elegant suite with lush garden views.' },
            { type: 'Beachfront Pool Suite', priceModifier: 400, description: 'Direct beach access and a private plunge pool.' },
        ]
    },
    {
      id: '13',
      slug: 'anantara-lawana-koh-samui-resort',
      name: 'Anantara Lawana Koh Samui Resort',
      location: 'Koh Samui, Thailand',
      description: 'Spacious villas with private pools, blending modern comforts with classic Chinese-Thai design influences.',
      price: 6700,
      originalPrice: 8375,
      discount: 20,
      hotel: { name: 'Anantara Lawana', description: 'Private pool villas with Sino-Thai style' },
      imageId: 'koh-samui-lawana',
      flightOptions: [
        { class: 'Economy', price: 1150, originalPrice: 1450, features: ['Comfortable seating', 'In-flight meals'] },
        { class: 'Business', price: 3400, originalPrice: 4200, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
      ],
      roomOptions: [
        { type: 'Deluxe Lawana', priceModifier: 0, description: 'Spacious room with a large balcony.' },
        { type: 'Anantara Pool Villa', priceModifier: 350, description: 'Private pool villa with luxury amenities.' },
      ]
    },
    {
      id: '14',
      slug: 'anantara-rasananda-koh-phangan-villas',
      name: 'Anantara Rasananda Koh Phangan Villas',
      location: 'Koh Phangan, Thailand',
      description: 'A collection of 64 luxurious pool suites and villas on a pristine beach, offering a secluded and indulgent escape.',
      price: 7000,
      originalPrice: 8750,
      discount: 20,
      hotel: { name: 'Anantara Rasananda', description: '64 luxury pool villas on the beach' },
      imageId: 'koh-phangan-villas',
      flightOptions: [
        { class: 'Economy', price: 1200, originalPrice: 1500, features: ['Comfortable seating', 'In-flight meals'] },
        { class: 'Business', price: 3600, originalPrice: 4500, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
      ],
       roomOptions: [
        { type: 'Pool Suite', priceModifier: 0, description: 'Luxurious suite with a private plunge pool.' },
        { type: 'Ocean Garden Pool Suite', priceModifier: 400, description: 'Direct beach access and a larger private pool.' },
      ]
    },
    // Maldives
    {
        id: '15',
        slug: 'anantara-dhigu-maldives-resort',
        name: 'Anantara Dhigu Maldives Resort',
        location: 'South Malé Atoll, Maldives',
        description: 'Family-friendly overwater villas (110 villas) in the tranquil Indian Ocean, offering endless horizons and turquoise waters. Price range from $925-2887.',
        price: 9500,
        originalPrice: 11875,
        discount: 20,
        hotel: { name: 'Anantara Dhigu', description: 'Family-friendly overwater villas' },
        imageId: 'maldives-dhigu',
        flightOptions: [
            { class: 'Economy', price: 1300, originalPrice: 1600, features: ['Comfortable seating', 'In-flight meals'] },
            { class: 'Business', price: 4500, originalPrice: 5600, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
        ],
         roomOptions: [
            { type: 'Sunrise Over Water Villa', priceModifier: 0, description: 'Wake up to stunning sunrises over the lagoon.' },
            { type: 'Sunset Pool Villa', priceModifier: 300, description: 'Private pool and perfect sunset views.' },
        ]
    },
    {
        id: '16',
        slug: 'anantara-kihavah-maldives-villas',
        name: 'Anantara Kihavah Maldives Villas',
        location: 'Baa Atoll, Maldives',
        description: 'Located in a UNESCO Biosphere Reserve, with 80 stunning overwater and beach villas with private pools and an underwater restaurant. Price from £5,222+.',
        price: 10500,
        originalPrice: 14000,
        discount: 25,
        hotel: { name: 'Anantara Kihavah', description: 'UNESCO Biosphere luxury villas' },
        imageId: 'maldives-kihavah',
        flightOptions: [
            { class: 'Economy', price: 1300, originalPrice: 1600, features: ['Comfortable seating', 'In-flight meals'] },
            { class: 'Business', price: 4500, originalPrice: 5600, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
        ],
        roomOptions: [
            { type: 'Beach Pool Villa', priceModifier: 0, description: 'Private villa nestled on a pristine beach.' },
            { type: 'Over Water Pool Villa', priceModifier: 500, description: 'Iconic villa with direct lagoon access.' },
            { type: 'Underwater Residence', priceModifier: 20000, description: 'Sleep beneath the ocean surface.' },
        ]
    },
    {
        id: '17',
        slug: 'naladhu-private-island-maldives',
        name: 'Naladhu Private Island Maldives',
        location: 'South Malé Atoll, Maldives',
        description: 'The ultimate exclusive retreat with 19 houses on a private island, complete with a personal butler for every guest.',
        price: 15500,
        originalPrice: 19375,
        discount: 20,
        hotel: { name: 'Naladhu Private Island', description: 'Exclusive private island with butlers' },
        imageId: 'maldives-naladhu',
        flightOptions: [
            { class: 'Economy', price: 1300, originalPrice: 1600, features: ['Comfortable seating', 'In-flight meals'] },
            { class: 'Business', price: 4500, originalPrice: 5600, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
        ],
        roomOptions: [
            { type: 'Ocean House', priceModifier: 0, description: 'Stunning house with private pool and ocean views.' },
            { type: 'Two Bedroom Residence', priceModifier: 5000, description: 'Expansive residence for groups or families.' },
        ]
    },
    {
      id: '18',
      slug: 'anantara-veli-maldives-resort',
      name: 'Anantara Veli Maldives Resort',
      location: 'South Malé Atoll, Maldives',
      description: 'An adults-only resort with 67 overwater bungalows, offering a romantic and serene escape. Price range from $748-1497.',
      price: 9800,
      originalPrice: 12250,
      discount: 20,
      hotel: { name: 'Anantara Veli', description: 'Adults-only overwater bungalows' },
      imageId: 'maldives-veli',
      flightOptions: [
        { class: 'Economy', price: 1300, originalPrice: 1600, features: ['Comfortable seating', 'In-flight meals'] },
        { class: 'Business', price: 4500, originalPrice: 5600, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
      ],
      roomOptions: [
        { type: 'Over Water Bungalow', priceModifier: 0, description: 'Romantic bungalow with direct lagoon access.' },
        { type: 'Superior Over Water Bungalow', priceModifier: 250, description: 'Extra space and premium location.' },
      ]
    },
    // Vietnam
    {
        id: '19',
        slug: 'anantara-quy-nhon-villas',
        name: 'Anantara Quy Nhon Villas',
        location: 'Quy Nhon, Vietnam',
        description: 'Secluded seaside villas, each with a private pool, offering unparalleled peace and tranquility on the Vietnamese coast.',
        price: 5800,
        originalPrice: 7250,
        discount: 20,
        hotel: { name: 'Anantara Quy Nhon', description: 'Seaside private pool villas' },
        imageId: 'vietnam-quy-nhon',
        flightOptions: [
            { class: 'Economy', price: 1000, originalPrice: 1250, features: ['Comfortable seating', 'In-flight meals'] },
            { class: 'Business', price: 3100, originalPrice: 3900, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
        ],
        roomOptions: [
            { type: 'Ocean View Pool Villa', priceModifier: 0, description: 'Villa with ocean vistas and private pool.' },
            { type: 'Beachfront Pool Villa', priceModifier: 300, description: 'Direct beach access and ultimate privacy.' },
        ]
    },
    {
      id: '20',
      slug: 'anantara-hoi-an-resort',
      name: 'Anantara Hoi An Resort',
      location: 'Hoi An, Vietnam',
      description: 'A boutique resort on the Thu Bon River, offering a charming blend of French colonial style and Vietnamese tradition. Price range from $251-291.',
      price: 5600,
      originalPrice: 7000,
      discount: 20,
      hotel: { name: 'Anantara Hoi An', description: 'Riverside French-colonial charm' },
      imageId: 'vietnam-hoi-an',
      flightOptions: [
        { class: 'Economy', price: 1020, originalPrice: 1275, features: ['Comfortable seating', 'In-flight meals'] },
        { class: 'Business', price: 3150, originalPrice: 3950, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
      ],
      roomOptions: [
        { type: 'Deluxe Garden View Suite', priceModifier: 0, description: 'Suite with a balcony overlooking the gardens.' },
        { type: 'Premium River View Suite', priceModifier: 150, description: 'Prime views of the Thu Bon River.' },
      ]
    },
    // Cambodia
    {
        id: '22',
        slug: 'anantara-angkor-resort',
        name: 'Anantara Angkor Resort',
        location: 'Siem Reap, Cambodia',
        description: 'A boutique luxury resort in Siem Reap, serving as the perfect gateway to the temples of Angkor Wat. Price range from $286-530.',
        price: 5000,
        originalPrice: 6250,
        discount: 20,
        hotel: { name: 'Anantara Angkor', description: 'Boutique gateway to Angkor Wat' },
        imageId: 'cambodia-angkor',
        flightOptions: [
            { class: 'Economy', price: 980, originalPrice: 1225, features: ['Comfortable seating', 'In-flight meals'] },
            { class: 'Business', price: 2900, originalPrice: 3625, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
        ],
        roomOptions: [
            { type: 'Deluxe Suite', priceModifier: 0, description: 'Spacious and elegantly designed suite.' },
            { type: 'Anantara Explorer Suite', priceModifier: 300, description: 'Includes a private driver for temple tours.' },
        ]
    },
    // Malaysia
    {
        id: '25',
        slug: 'anantara-desaru-coast-resort-villas',
        name: 'Anantara Desaru Coast Resort & Villas',
        location: 'Desaru, Malaysia',
        description: 'Coastal luxury with rooms and villas nestled in lush tropical gardens, perfect for leisure and family getaways. Price range from $287-692.',
        price: 5900,
        originalPrice: 7375,
        discount: 20,
        hotel: { name: 'Anantara Desaru Coast', description: 'Coastal luxury in tropical gardens' },
        imageId: 'malaysia-desaru',
        flightOptions: [
            { class: 'Economy', price: 900, originalPrice: 1125, features: ['Comfortable seating', 'In-flight meals'] },
            { class: 'Business', price: 2800, originalPrice: 3500, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
        ],
        roomOptions: [
            { type: 'Premier Lagoon View', priceModifier: 0, description: 'Room with views of the resort lagoon.' },
            { type: 'Beachfront Residence', priceModifier: 1200, description: 'Multi-bedroom residence on the beach.' },
        ]
    },
    // Sri Lanka
    {
        id: '26',
        slug: 'anantara-peace-haven-tangalle-resort',
        name: 'Anantara Peace Haven Tangalle Resort',
        location: 'Tangalle, Sri Lanka',
        description: 'A stunning clifftop resort with sweeping ocean views and a world-class Ayurveda spa. Price range from $238-904+.',
        price: 6200,
        originalPrice: 7750,
        discount: 20,
        hotel: { name: 'Anantara Peace Haven', description: 'Clifftop resort with Ayurveda spa' },
        imageId: 'sri-lanka-tangalle',
        flightOptions: [
            { class: 'Economy', price: 1100, originalPrice: 1375, features: ['Comfortable seating', 'In-flight meals'] },
            { class: 'Business', price: 3800, originalPrice: 4750, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
        ],
        roomOptions: [
            { type: 'Premier Ocean View', priceModifier: 0, description: 'Room with beautiful ocean vistas.' },
            { type: 'Garden Pool Villa', priceModifier: 300, description: 'Private villa with its own garden and pool.' },
        ]
    },
    {
        id: '27',
        slug: 'anantara-kalutara-resort',
        name: 'Anantara Kalutara Resort',
        location: 'Kalutara, Sri Lanka',
        description: 'A family-friendly resort with unique river and ocean views, offering stunning coastal lagoon scenery and local culture.',
        price: 5800,
        originalPrice: 7250,
        discount: 20,
        hotel: { name: 'Anantara Kalutara', description: 'Coastal lagoon views and local culture' },
        imageId: 'sri-lanka-kalutara',
        flightOptions: [
            { class: 'Economy', price: 1100, originalPrice: 1375, features: ['Comfortable seating', 'In-flight meals'] },
            { class: 'Business', price: 3800, originalPrice: 4750, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
        ],
        roomOptions: [
            { type: 'Lagoon View Room', priceModifier: 0, description: 'Views of the serene Kalu Ganga lagoon.' },
            { type: 'Ocean View Pool Suite', priceModifier: 250, description: 'Suite with ocean views and a plunge pool.' },
        ]
    },
    // Indonesia
    {
        id: '28',
        slug: 'anantara-uluwatu-bali-resort',
        name: 'Anantara Uluwatu Bali Resort',
        location: 'Bali, Indonesia',
        description: 'An all-suite and villa cliffside resort in Uluwatu, a world-renowned surfing spot, offering dramatic views. Price range from $283-369.',
        price: 6400,
        originalPrice: 8000,
        discount: 20,
        hotel: { name: 'Anantara Uluwatu', description: 'All-suite & villa cliffside resort' },
        imageId: 'indonesia-uluwatu',
        flightOptions: [
            { class: 'Economy', price: 1050, originalPrice: 1312, features: ['Comfortable seating', 'In-flight meals'] },
            { class: 'Business', price: 3200, originalPrice: 4000, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
        ],
        roomOptions: [
            { type: 'Ocean View Suite', priceModifier: 0, description: 'Spacious suite with views of the Indian Ocean.' },
            { type: 'Cliff Edge Oceanfront Suite', priceModifier: 200, description: 'Dramatic views from the edge of the cliff.' },
        ]
    },
    // Middle East
    // UAE
    {
      id: '38',
      slug: 'anantara-the-palm-dubai-resort',
      name: 'Anantara The Palm Dubai Resort',
      location: 'Dubai, UAE',
      description: 'A luxurious Thai-style resort on the iconic Palm Jumeirah with over-water villas and a private beach. Price from $324+.',
      price: 8500,
      originalPrice: 10625,
      discount: 20,
      hotel: { name: 'Anantara The Palm Dubai', description: 'Thai-style over-water villas' },
      imageId: 'uae-palm-dubai',
      flightOptions: [
        { class: 'Economy', price: 550, originalPrice: 687, features: ['Comfortable seating', 'In-flight meals'] },
        { class: 'Business', price: 2100, originalPrice: 2625, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
      ],
      roomOptions: [
        { type: 'Premier Lagoon View', priceModifier: 0, description: 'Room with views over the resort\'s lagoons.' },
        { type: 'Over Water Villa', priceModifier: 1000, description: 'Iconic villa suspended over the Arabian Gulf.' },
      ]
    },
    {
        id: '39',
        slug: 'qasr-al-sarab-desert-resort-by-anantara',
        name: 'Qasr Al Sarab Desert Resort by Anantara',
        location: 'Abu Dhabi, UAE',
        description: 'The quintessential desert luxury experience, with camel riding across majestic dunes in the Empty Quarter. Price range from $572-1023.',
        price: 8800,
        originalPrice: 11000,
        discount: 20,
        hotel: { name: 'Qasr Al Sarab', description: 'Luxury desert dune experience' },
        imageId: 'uae-qasr-al-sarab',
        flightOptions: [
            { class: 'Economy', price: 550, originalPrice: 687, features: ['Comfortable seating', 'In-flight meals'] },
            { class: 'Business', price: 2100, originalPrice: 2625, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
        ],
        roomOptions: [
            { type: 'Deluxe Garden Room', priceModifier: 0, description: 'Room with a private garden terrace.' },
            { type: 'One Bedroom Pool Villa', priceModifier: 800, description: 'Expansive villa with a private plunge pool.' },
        ]
    },
    // Qatar
    {
      id: '40',
      slug: 'banana-island-resort-doha-by-anantara',
      name: 'Banana Island Resort Doha by Anantara',
      location: 'Doha, Qatar',
      description: 'A crescent of golden beach and over-water villas on a private island paradise. Price range from $296-607.',
      price: 7800,
      originalPrice: 9750,
      discount: 20,
      hotel: { name: 'Banana Island Resort Doha', description: 'Private island with over-water villas' },
      imageId: 'qatar-banana-island',
      flightOptions: [
        { class: 'Economy', price: 600, originalPrice: 750, features: ['Comfortable seating', 'In-flight meals'] },
        { class: 'Business', price: 2300, originalPrice: 2875, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
      ],
      roomOptions: [
        { type: 'Premier Sea View Room', priceModifier: 0, description: 'Room with stunning views of the Arabian Sea.' },
        { type: 'Over Water Villa', priceModifier: 900, description: 'Spacious villa perched above the turquoise waters.' },
      ]
    },
    // Oman
    {
        id: '41',
        slug: 'anantara-al-jabal-al-akhdar-resort',
        name: 'Anantara Al Jabal Al Akhdar Resort',
        location: 'Jabal Akhdar, Oman',
        description: 'High-mountain luxury offering dramatic canyon views and a cool, serene climate. Price range from $680-2440.',
        price: 7600,
        originalPrice: 9500,
        discount: 20,
        hotel: { name: 'Anantara Al Jabal Al Akhdar', description: 'Luxury resort with canyon views' },
        imageId: 'oman-jabal-akhdar',
        flightOptions: [
            { class: 'Economy', price: 650, originalPrice: 812, features: ['Comfortable seating', 'In-flight meals'] },
            { class: 'Business', price: 2400, originalPrice: 3000, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
        ],
        roomOptions: [
            { type: 'Canyon View Room', priceModifier: 0, description: 'Room with a balcony overlooking the canyon.' },
            { type: 'Cliff Pool Villa', priceModifier: 1000, description: 'Private villa with a pool on the cliff edge.' },
        ]
    },
    {
        id: '48',
        slug: 'al-baleed-resort-salalah-by-anantara',
        name: 'Al Baleed Resort Salalah by Anantara',
        location: 'Salalah, Oman',
        description: 'A beachfront oasis with private pool villas and a spa renowned for its frankincense rituals.',
        price: 7300,
        originalPrice: 9125,
        discount: 20,
        hotel: { name: 'Al Baleed Resort Salalah', description: 'Pool villas with frankincense spa' },
        imageId: 'oman-salalah',
        flightOptions: [
            { class: 'Economy', price: 700, originalPrice: 875, features: ['Comfortable seating', 'In-flight meals'] },
            { class: 'Business', price: 2600, originalPrice: 3250, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
        ],
        roomOptions: [
            { type: 'Garden View Pool Villa', priceModifier: 0, description: 'Villa with a private garden and pool.' },
            { type: 'Beach Pool Villa', priceModifier: 400, description: 'Direct beach access from your private villa.' },
        ]
    },
    // Africa
    // Mozambique
    {
        id: '44',
        slug: 'anantara-bazaruto-island-resort',
        name: 'Anantara Bazaruto Island Resort',
        location: 'Bazaruto Archipelago, Mozambique',
        description: 'A private island resort within a protected marine reserve, offering pristine beaches and luxury villas. Price range from $1093-1827.',
        price: 9800,
        originalPrice: 12564,
        discount: 22,
        hotel: { name: 'Anantara Bazaruto Island', description: 'All-inclusive private island resort' },
        imageId: 'mozambique-bazaruto',
        flightOptions: [
            { class: 'Economy', price: 1300, originalPrice: 1625, features: ['Comfortable seating', 'In-flight meals'] },
            { class: 'Business', price: 4800, originalPrice: 6000, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
        ],
        roomOptions: [
            { type: 'Beach Villa', priceModifier: 0, description: 'Charming villa with direct access to the beach.' },
            { type: 'Sea View Pool Villa', priceModifier: 500, description: 'Private pool and panoramic ocean views.' },
        ]
    },
    {
      id: '45',
      slug: 'anantara-medjumbe-island-resort',
      name: 'Anantara Medjumbe Island Resort',
      location: 'Quirimbas Archipelago, Mozambique',
      description: 'An intimate collection of 12 private pool villas on a remote island, offering the ultimate romantic escape.',
      price: 11000,
      originalPrice: 13750,
      discount: 20,
      hotel: { name: 'Anantara Medjumbe Island', description: '12 private pool villas on remote island' },
      imageId: 'mozambique-medjumbe',
      flightOptions: [
        { class: 'Economy', price: 1400, originalPrice: 1750, features: ['Comfortable seating', 'In-flight meals'] },
        { class: 'Business', price: 5200, originalPrice: 6500, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
      ],
      roomOptions: [
        { type: 'Beach Pool Villa', priceModifier: 0, description: 'The only room type, ensuring exclusivity and privacy.' },
      ]
    },
    // Zambia
    {
        id: '46',
        slug: 'the-royal-livingstone-victoria-falls-zambia-hotel-by-anantara',
        name: 'The Royal Livingstone Hotel by Anantara',
        location: 'Victoria Falls, Zambia',
        description: 'Colonial-style elegance on the riverfront, with resident wildlife and just steps from the magnificent Victoria Falls. Price range from $647-1302.',
        price: 8000,
        originalPrice: 10400,
        discount: 23,
        hotel: { name: 'The Royal Livingstone', description: 'Riverfront elegance near Victoria Falls' },
        imageId: 'zambia-victoria-falls',
        flightOptions: [
            { class: 'Economy', price: 1200, originalPrice: 1500, features: ['Comfortable seating', 'In-flight meals'] },
            { class: 'Business', price: 4500, originalPrice: 5625, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
        ],
        roomOptions: [
            { type: 'Luxury King Room', priceModifier: 0, description: 'Elegant room with Victorian-style decor.' },
            { type: 'Livingstone Suite', priceModifier: 600, description: 'Spacious suite with a separate lounge and river views.' },
        ]
    },
    // Seychelles
    {
      id: '47',
      slug: 'anantara-maia-seychelles-villas',
      name: 'Anantara Maia Seychelles Villas',
      location: 'Mahé, Seychelles',
      description: 'Exclusive private villas with dedicated butlers, set on a pristine, secluded peninsula. Price range from $2102-2915+.',
      price: 12500,
      originalPrice: 15625,
      discount: 20,
      hotel: { name: 'Anantara Maia Seychelles', description: 'Private peninsula villas with butlers' },
      imageId: 'seychelles-maia',
      flightOptions: [
        { class: 'Economy', price: 1250, originalPrice: 1562, features: ['Comfortable seating', 'In-flight meals'] },
        { class: 'Business', price: 4700, originalPrice: 5875, features: ['Lie-flat seats', 'Gourmet dining', 'Lounge access'] }
      ],
      roomOptions: [
        { type: 'Ocean View Pool Villa', priceModifier: 0, description: 'Villa with stunning ocean views and private pool.' },
        { type: 'Maia Signature Villa', priceModifier: 2000, description: 'Ultimate privacy and personalized service.' },
      ]
    }
];

const itineraries: { [key: string]: { day: number; title: string; description: string }[] } = {
  '1': [
    { day: 1, title: 'Arrival & Riverside Dinner', description: 'Arrive at your urban oasis and enjoy a welcome dinner by the Chao Phraya River.' },
    { day: 2, title: 'Long-tail Boat Canal Tour', description: 'Explore the historic klongs (canals) of Bangkok in a traditional long-tail boat.' },
    { day: 3, title: 'Temple Hopping & Street Food', description: 'Visit iconic temples like Wat Arun and Wat Pho, and indulge in a guided street food tour.' },
    { day: 4, title: 'Spa & Relaxation', description: 'Rejuvenate with a signature spa treatment and relax in the tropical gardens.' },
    { day: 5, title: 'Departure', description: 'Enjoy a final breakfast overlooking the river before your departure.' }
  ],
  '16': [
    { day: 1, title: 'Arrival & Underwater Dinner', description: 'Arrive at your overwater villa and enjoy a spectacular dinner at the underwater restaurant.' },
    { day: 2, title: 'Private Yacht Excursion', description: 'Explore the atoll on a private yacht, with opportunities for snorkeling and dolphin watching.' },
    { day: 3, title: 'Observatory & Spa', description: 'Spend the day relaxing at the spa, followed by an evening of stargazing at the overwater observatory.' },
    { day: 4, title: 'Cooking Class & Leisure', description: 'Learn the secrets of Maldivian cuisine with a private cooking class and enjoy the afternoon at your leisure.' },
    { day: 5, title: 'Departure', description: 'Enjoy a final breakfast before your departure.' }
  ],
  '5': [
    { day: 1, title: 'Arrival & Jungle Welcome', description: 'Settle into your luxurious room and enjoy the stunning views of three countries.' },
    { day: 2, title: 'Walking with Giants', description: 'Join the elephants and their mahouts for a walk through the jungle, learning about their lives.' },
    { day: 3, title: 'Golden Triangle Discovery', description: 'Take a longtail boat trip along the Mekong River to where Thailand, Myanmar, and Laos meet.' },
    { day: 4, title: 'Spa & Relaxation', description: 'Indulge in a traditional Thai spa treatment and relax by the infinity pool.' },
    { day: 5, title: 'Departure', description: 'Enjoy a final breakfast before your journey onwards.' }
  ],
  '41': [
      { day: 1, title: 'Arrival at the Green Mountain', description: 'Check into your cliffside room and marvel at the breathtaking canyon views.' },
      { day: 2, title: 'Canyon Exploration', description: 'Hike through ancient villages and terraced farms with a local guide.' },
      { day: 3, title: 'Stargazing & Culture', description: 'Experience the clear night sky with a professional stargazing session.' },
      { day: 4, title: 'Relax and Rejuvenate', description: 'Enjoy the resort\'s infinity pool and indulge in a signature spa treatment.' },
      { day: 5, title: 'Departure', description: 'Depart from the mountains with unforgettable memories.' }
  ],
  '46': [
      { day: 1, title: 'Arrival at Victoria Falls', description: 'Arrive at The Royal Livingstone and enjoy a cocktail with views of the Zambezi River.' },
      { day: 2, title: 'Tour of the Falls', description: 'Take a guided walking tour of the awe-inspiring Victoria Falls, with unlimited access.' },
      { day: 3, title: 'Sunset River Cruise', description: 'Experience a magical sunset cruise on the Zambezi, spotting wildlife along the banks.' },
      { day: 4, title: 'Livingstone Island', description: 'Visit Livingstone Island and swim in Devil\'s Pool on the edge of the falls (seasonal).' },
      { day: 5, title: 'Departure', description: 'Enjoy a final view of the "Smoke that Thunders" before you depart.' }
  ],
  '39': [
      { day: 1, title: 'Arrival in the Empty Quarter', description: 'Arrive at your fortress-like resort amidst the world\'s largest sand desert.' },
      { day: 2, title: 'Dune Bashing & Camel Trek', description: 'Experience the thrill of dune bashing in a 4x4 followed by a serene sunset camel trek.' },
      { day: 3, title: 'Desert Archery & Falconry', description: 'Try your hand at ancient desert sports like archery and witness a majestic falconry show.' },
      { day: 4, 'title': 'Pool & Spa Relaxation', description: 'Relax by the oasis-like pool and indulge in a desert-inspired spa treatment.' },
      { day: 5, title: 'Departure', description: 'Depart from the magical desert landscape.' }
  ],
};

const allDestinations: Destination[] = destinationsData.map(d => ({
  ...d,
  itinerary: itineraries[d.id as keyof typeof itineraries] || [
    { day: 1, title: 'Arrival & Welcome', description: 'Arrive at your destination, check into your luxurious accommodation, and enjoy a welcome dinner.' },
    { day: 2, title: 'Local Exploration', description: 'Discover the local culture, landmarks, and hidden gems with a guided tour.' },
    { day: 3, title: 'Relax & Unwind', description: 'Enjoy a day of leisure at the resort, whether by the pool, on the beach, or at the spa.' },
    { day: 4, title: 'Adventure & Activities', description: 'Engage in exciting activities offered by the resort, from water sports to cultural workshops.' },
    { day: 5, title: 'Farewell Breakfast', description: 'Enjoy a final delicious breakfast before your departure.' }
  ]
}));

export function getDestinations(): Destination[] {
  return allDestinations.map((d) => ({
    ...d,
    image: placeholderData.placeholderImages.find(p => p.id === d.imageId)
  }));
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  const destination = allDestinations.find((d) => d.slug === slug);
  if (!destination) {
    return undefined;
  }
  return {
    ...destination,
    image: placeholderData.placeholderImages.find(p => p.id === destination.imageId)
  };
}

export function getDestinationsByIds(ids: string[]): Destination[] {
    return getDestinations().filter(d => ids.includes(d.id));
}
