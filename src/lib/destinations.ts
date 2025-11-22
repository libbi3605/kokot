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

const destinationsData: Omit<Destination, 'itinerary' | 'image'>[] = [
    // Asia
    // Thailand
    {
      id: '1',
      slug: 'anantara-riverside-bangkok-resort',
      name: 'Anantara Riverside Bangkok Resort',
      location: 'Bangkok, Thailand',
      description: 'A riverside urban oasis in tropical gardens offering a serene escape. Perfect for couples and families.',
      price: 6800,
      originalPrice: 8000,
      discount: 15,
      hotel: { name: 'Anantara Riverside Bangkok', description: 'Riverside luxury with Chao Phraya views' },
      imageId: 'bangkok-riverside'
    },
    {
      id: '2',
      slug: 'anantara-siam-bangkok-hotel',
      name: 'Anantara Siam Bangkok Hotel',
      location: 'Bangkok, Thailand',
      description: 'An iconic city hotel featuring traditional Thai décor and unparalleled luxury in the heart of Bangkok.',
      price: 7600,
      originalPrice: 9000,
      discount: 16,
      hotel: { name: 'Anantara Siam Bangkok', description: 'Urban luxury with Thai heritage' },
      imageId: 'bangkok-hotel'
    },
    {
      id: '3',
      slug: 'loy-pela-voyages',
      name: 'Loy Pela Voyages',
      location: 'Chao Phraya River, Thailand',
      description: 'A boutique rice barge cruise along the historic Chao Phraya River, offering an intimate and luxurious journey.',
      price: 9000,
      originalPrice: 11000,
      discount: 18,
      hotel: { name: 'Loy Pela Voyages', description: 'Boutique rice barge cruise' },
      imageId: 'chao-phraya-cruise'
    },
    {
      id: '4',
      slug: 'anantara-chiang-mai-resort',
      name: 'Anantara Chiang Mai Resort',
      location: 'Chiang Mai, Thailand',
      description: 'A central riverfront resort perfect for historic and culinary adventures in Northern Thailand.',
      price: 7300,
      originalPrice: 8400,
      discount: 13,
      hotel: { name: 'Anantara Chiang Mai', description: 'Central riverfront luxury' },
      imageId: 'chiang-mai-riverfront'
    },
    {
      id: '5',
      slug: 'anantara-chiang-mai-serviced-suites',
      name: 'Anantara Chiang Mai Serviced Suites',
      location: 'Chiang Mai, Thailand',
      description: 'Family-friendly, long-stay suites in the city center, offering comfort and convenience for extended stays.',
      price: 6600,
      originalPrice: 7400,
      discount: 11,
      hotel: { name: 'Anantara Chiang Mai Suites', description: 'Long-stay family suites' },
      imageId: 'chiang-mai-suites'
    },
    {
      id: '6',
      slug: 'anantara-golden-triangle-elephant-camp',
      name: 'Anantara Golden Triangle Elephant Camp & Resort',
      location: 'Chiang Rai, Thailand',
      description: 'A jungle ridge resort offering immersive nature experiences with rescued elephants. A truly unique adventure.',
      price: 9600,
      originalPrice: 11600,
      discount: 17,
      hotel: { name: 'Anantara Golden Triangle', description: 'Jungle resort with elephant sanctuary' },
      imageId: 'golden-triangle-elephants'
    },
    {
        id: '7',
        slug: 'anantara-hua-hin-resort',
        name: 'Anantara Hua Hin Resort',
        location: 'Hua Hin, Thailand',
        description: 'A beautiful beachfront resort designed like a traditional Thai village, perfect for families and romantic getaways.',
        price: 7000,
        originalPrice: 8200,
        discount: 15,
        hotel: { name: 'Anantara Hua Hin', description: 'Beachfront Thai village resort' },
        imageId: 'hua-hin-beach'
    },
    {
        id: '8',
        slug: 'anantara-mai-khao-phuket-villas',
        name: 'Anantara Mai Khao Phuket Villas',
        location: 'Phuket, Thailand',
        description: 'Luxurious private pool villas on a pristine beachfront, conveniently located near the airport for a seamless arrival.',
        price: 8400,
        originalPrice: 10000,
        discount: 16,
        hotel: { name: 'Anantara Mai Khao', description: 'Private pool villas on the beach' },
        imageId: 'phuket-villas'
    },
    {
        id: '9',
        slug: 'anantara-layan-phuket-resort',
        name: 'Anantara Layan Phuket Resort',
        location: 'Phuket, Thailand',
        description: 'A romantic escape in a secluded cove with breathtaking ocean views and ultimate privacy.',
        price: 8800,
        originalPrice: 10400,
        discount: 15,
        hotel: { name: 'Anantara Layan', description: 'Secluded and romantic ocean views' },
        imageId: 'phuket-cove'
    },
    {
        id: '10',
        slug: 'layan-residences-by-anantara',
        name: 'Layan Residences by Anantara',
        location: 'Phuket, Thailand',
        description: 'Ultra-luxury residences offering unparalleled ocean views and exclusive private amenities for the discerning traveler.',
        price: 15000,
        originalPrice: 18000,
        discount: 17,
        hotel: { name: 'Layan Residences', description: 'Ultra-luxury private residences' },
        imageId: 'phuket-residences'
    },
    {
        id: '11',
        slug: 'anantara-vacation-club-mai-khao-phuket',
        name: 'Anantara Vacation Club Mai Khao Phuket',
        location: 'Phuket, Thailand',
        description: 'Family suites with kitchens near Mai Khao Beach, perfect for a home-away-from-home vacation experience.',
        price: 7800,
        originalPrice: 9200,
        discount: 15,
        hotel: { name: 'Anantara Vacation Club', description: 'Family suites with kitchens' },
        imageId: 'phuket-vacation-club'
    },
    {
        id: '12',
        slug: 'anantara-bophut-koh-samui-resort',
        name: 'Anantara Bophut Koh Samui Resort',
        location: 'Koh Samui, Thailand',
        description: 'A chic beachfront resort offering a wide array of water sports and easy access to Fisherman\'s Village.',
        price: 8200,
        originalPrice: 9600,
        discount: 15,
        hotel: { name: 'Anantara Bophut', description: 'Chic resort with water sports' },
        imageId: 'koh-samui-bophut'
    },
    {
        id: '13',
        slug: 'anantara-lawana-koh-samui-resort',
        name: 'Anantara Lawana Koh Samui Resort',
        location: 'Koh Samui, Thailand',
        description: 'A village-inspired resort on Chaweng Beach with stunning private-plunge pools and direct beach access.',
        price: 8600,
        originalPrice: 10200,
        discount: 16,
        hotel: { name: 'Anantara Lawana', description: 'Village-inspired resort with pools' },
        imageId: 'koh-samui-lawana'
    },
    {
        id: '14',
        slug: 'anantara-rasananda-koh-phangan-villas',
        name: 'Anantara Rasananda Koh Phangan Villas',
        location: 'Koh Phangan, Thailand',
        description: 'Luxury villas nestled in the jungle overlooking the sea, a perfect base for diving enthusiasts and nature lovers.',
        price: 9200,
        originalPrice: 11000,
        discount: 16,
        hotel: { name: 'Anantara Rasananda', description: 'Jungle-view villas for diving' },
        imageId: 'koh-phangan-villas'
    },

    // Maldives
    {
        id: '15',
        slug: 'anantara-dhigu-maldives-resort',
        name: 'Anantara Dhigu Maldives Resort',
        location: 'Maldives',
        description: 'Family-friendly overwater villas in the tranquil Indian Ocean, offering endless horizons and turquoise waters.',
        price: 11000,
        originalPrice: 13600,
        discount: 19,
        hotel: { name: 'Anantara Dhigu', description: 'Family-friendly overwater villas' },
        imageId: 'maldives-dhigu'
    },
    {
        id: '16',
        slug: 'anantara-kihavah-maldives-villas',
        name: 'Anantara Kihavah Maldives Villas',
        location: 'Maldives',
        description: 'Located in a UNESCO Biosphere Reserve, with stunning overwater and beach villas and an underwater restaurant.',
        price: 12400,
        originalPrice: 15000,
        discount: 17,
        hotel: { name: 'Anantara Kihavah', description: 'UNESCO Biosphere luxury villas' },
        imageId: 'maldives-kihavah'
    },
    {
        id: '17',
        slug: 'naladhu-private-island-maldives',
        name: 'Naladhu Private Island Maldives',
        location: 'Maldives',
        description: 'The ultimate exclusive retreat on a private island, complete with a personal butler for every guest.',
        price: 18000,
        originalPrice: 22000,
        discount: 18,
        hotel: { name: 'Naladhu Private Island', description: 'Exclusive private island with butlers' },
        imageId: 'maldives-naladhu'
    },
    {
        id: '18',
        slug: 'anantara-veli-maldives-resort',
        name: 'Anantara Veli Maldives Resort',
        location: 'Maldives',
        description: 'An adults-only paradise offering the pinnacle of overwater luxury, romance, and tranquility.',
        price: 11600,
        originalPrice: 14000,
        discount: 17,
        hotel: { name: 'Anantara Veli', description: 'Adults-only overwater luxury' },
        imageId: 'maldives-veli'
    },

    // Vietnam
    {
        id: '19',
        slug: 'anantara-quy-nhon-villas',
        name: 'Anantara Quy Nhon Villas',
        location: 'Quy Nhon, Vietnam',
        description: 'Secluded seaside villas, each with a private pool, offering unparalleled peace and tranquility on the Vietnamese coast.',
        price: 7400,
        originalPrice: 8600,
        discount: 14,
        hotel: { name: 'Anantara Quy Nhon', description: 'Seaside private pool villas' },
        imageId: 'vietnam-quy-nhon'
    },
    {
        id: '20',
        slug: 'anantara-hoi-an-resort',
        name: 'Anantara Hoi An Resort',
        location: 'Hoi An, Vietnam',
        description: 'A charming riverside resort in the heart of a historic town, rich in culture and heritage.',
        price: 6800,
        originalPrice: 7800,
        discount: 13,
        hotel: { name: 'Anantara Hoi An', description: 'Riverside resort in historic town' },
        imageId: 'vietnam-hoi-an'
    },
    {
        id: '21',
        slug: 'anantara-mui-ne-resort',
        name: 'Anantara Mui Ne Resort',
        location: 'Mui Ne, Vietnam',
        description: 'A vibrant beachfront resort famous for its stunning sand dunes and wide range of activities.',
        price: 7100,
        originalPrice: 8200,
        discount: 13,
        hotel: { name: 'Anantara Mui Ne', description: 'Beachfront resort near sand dunes' },
        imageId: 'vietnam-mui-ne'
    },

    // Cambodia
    {
        id: '22',
        slug: 'anantara-angkor-resort',
        name: 'Anantara Angkor Resort',
        location: 'Siem Reap, Cambodia',
        description: 'A boutique luxury resort in Siem Reap, serving as the perfect gateway to the temples of Angkor Wat.',
        price: 6600,
        originalPrice: 7600,
        discount: 13,
        hotel: { name: 'Anantara Angkor', description: 'Boutique gateway to Angkor Wat' },
        imageId: 'cambodia-angkor'
    },

    // China
    {
        id: '23',
        slug: 'anantara-xishuangbanna-resort',
        name: 'Anantara Xishuangbanna Resort',
        location: 'Yunnan, China',
        description: 'A tranquil rainforest escape in China\'s Yunnan Province, surrounded by lush botanical gardens.',
        price: 7200,
        originalPrice: 8400,
        discount: 14,
        hotel: { name: 'Anantara Xishuangbanna', description: 'Rainforest escape in Yunnan' },
        imageId: 'china-xishuangbanna'
    },
    {
        id: '24',
        slug: 'anantara-guiyang-resort',
        name: 'Anantara Guiyang Resort',
        location: 'Guiyang, China',
        description: 'A modern resort that blends natural landscapes with city convenience, offering a unique urban retreat.',
        price: 7000,
        originalPrice: 8000,
        discount: 13,
        hotel: { name: 'Anantara Guiyang', description: 'Modern blend of nature and city' },
        imageId: 'china-guiyang'
    },

    // Malaysia
    {
        id: '25',
        slug: 'anantara-desaru-coast-resort-villas',
        name: 'Anantara Desaru Coast Resort & Villas',
        location: 'Desaru, Malaysia',
        description: 'Coastal luxury perfect for leisure and family getaways on the beautiful Desaru Coast.',
        price: 7500,
        originalPrice: 8800,
        discount: 15,
        hotel: { name: 'Anantara Desaru Coast', description: 'Coastal luxury for families' },
        imageId: 'malaysia-desaru'
    },
    // Sri Lanka
    {
        id: '26',
        slug: 'anantara-peace-haven-tangalle-resort',
        name: 'Anantara Peace Haven Tangalle Resort',
        location: 'Tangalle, Sri Lanka',
        description: 'A stunning clifftop resort with sweeping ocean views and a world-class Ayurveda spa.',
        price: 7800,
        originalPrice: 9200,
        discount: 15,
        hotel: { name: 'Anantara Peace Haven', description: 'Clifftop resort with Ayurveda spa' },
        imageId: 'sri-lanka-tangalle'
    },
    {
        id: '27',
        slug: 'anantara-kalutara-resort',
        name: 'Anantara Kalutara Resort',
        location: 'Kalutara, Sri Lanka',
        description: 'A family-friendly resort with unique river and ocean views, immersed in local culture.',
        price: 7300,
        originalPrice: 8600,
        discount: 15,
        hotel: { name: 'Anantara Kalutara', description: 'River/ocean views and local culture' },
        imageId: 'sri-lanka-kalutara'
    },

    // Indonesia
    {
        id: '28',
        slug: 'anantara-uluwatu-bali-resort',
        name: 'Anantara Uluwatu Bali Resort',
        location: 'Bali, Indonesia',
        description: 'An oceanfront, cliffside resort in Uluwatu, a world-renowned surfing spot.',
        price: 8000,
        originalPrice: 9400,
        discount: 15,
        hotel: { name: 'Anantara Uluwatu', description: 'Cliffside resort for surfing' },
        imageId: 'indonesia-uluwatu'
    },
    {
        id: '29',
        slug: 'anantara-seminyak-bali-resort',
        name: 'Anantara Seminyak Bali Resort',
        location: 'Bali, Indonesia',
        description: 'Located on the famous Seminyak Beach, this resort is in the heart of a vibrant and bustling area.',
        price: 7900,
        originalPrice: 9200,
        discount: 14,
        hotel: { name: 'Anantara Seminyak', description: 'Resort in vibrant Seminyak' },
        imageId: 'indonesia-seminyak'
    },

    // India
    {
        id: '30',
        slug: 'anantara-jaipur-hotel',
        name: 'Anantara Jaipur Hotel',
        location: 'Jaipur, India',
        description: 'Soon to open in India’s Pink City, offering luxury accommodations and grand event spaces.',
        price: 8400,
        originalPrice: 10000,
        discount: 16,
        hotel: { name: 'Anantara Jaipur', description: 'Upcoming luxury in the Pink City' },
        imageId: 'india-jaipur'
    },

    // Middle East
    // UAE
    {
        id: '31',
        slug: 'anantara-downtown-dubai-hotel',
        name: 'Anantara Downtown Dubai Hotel',
        location: 'Dubai, UAE',
        description: 'A prime downtown location perfect for both business and leisure travelers in Dubai.',
        price: 9000,
        originalPrice: 10600,
        discount: 15,
        hotel: { name: 'Anantara Downtown Dubai', description: 'Downtown hub for business/leisure' },
        imageId: 'uae-downtown-dubai'
    },
    {
        id: '32',
        slug: 'anantara-mina-ras-al-khaimah-resort',
        name: 'Anantara Mina Ras Al Khaimah Resort',
        location: 'Ras Al Khaimah, UAE',
        description: 'A luxurious island escape offering adventure and relaxation in equal measure.',
        price: 8600,
        originalPrice: 10200,
        discount: 16,
        hotel: { name: 'Anantara Mina Ras Al Khaimah', description: 'Island escape with adventure' },
        imageId: 'uae-ras-al-khaimah'
    },
    {
        id: '33',
        slug: 'anantara-santorini-abu-dhabi-retreat',
        name: 'Anantara Santorini Abu Dhabi Retreat',
        location: 'Abu Dhabi, UAE',
        description: 'A Grecian-inspired retreat with private beaches and serene, whitewashed architecture.',
        price: 9600,
        originalPrice: 11400,
        discount: 16,
        hotel: { name: 'Anantara Santorini Abu Dhabi', description: 'Grecian-inspired private retreat' },
        imageId: 'uae-santorini-abudhabi'
    },
    {
        id: '34',
        slug: 'anantara-sir-bani-yas-al-sahel-resort',
        name: 'Anantara Sir Bani Yas Island Al Sahel Villa Resort',
        location: 'Sir Bani Yas Island, UAE',
        description: 'Safari-style villas located within a stunning wildlife nature reserve.',
        price: 10400,
        originalPrice: 12400,
        discount: 16,
        hotel: { name: 'Al Sahel Villa Resort', description: 'Safari-style villas in a nature reserve' },
        imageId: 'uae-al-sahel'
    },
    {
        id: '35',
        slug: 'anantara-sir-bani-yas-al-yamm-resort',
        name: 'Anantara Sir Bani Yas Island Al Yamm Villa Resort',
        location: 'Sir Bani Yas Island, UAE',
        description: 'Beachfront villas offering views of the mangrove lagoon and opportunities for wildlife viewing.',
        price: 10200,
        originalPrice: 12200,
        discount: 16,
        hotel: { name: 'Al Yamm Villa Resort', description: 'Beachfront villas near mangroves' },
        imageId: 'uae-al-yamm'
    },
    {
        id: '36',
        slug: 'anantara-the-palm-dubai-resort',
        name: 'Anantara The Palm Dubai Resort',
        location: 'Dubai, UAE',
        description: 'Features the only overwater villas in the UAE, with access to both beach and lagoon pools.',
        price: 11000,
        originalPrice: 13200,
        discount: 17,
        hotel: { name: 'Anantara The Palm Dubai', description: 'UAE\'s only overwater villas' },
        imageId: 'uae-the-palm'
    },
    {
        id: '37',
        slug: 'anantara-world-islands-dubai-resort',
        name: 'Anantara World Islands Dubai Resort',
        location: 'Dubai, UAE',
        description: 'An exclusive island getaway within the iconic World Islands archipelago.',
        price: 12000,
        originalPrice: 14400,
        discount: 17,
        hotel: { name: 'Anantara World Islands', description: 'Exclusive resort in the World Islands' },
        imageId: 'uae-world-islands'
    },
    {
        id: '38',
        slug: 'desert-islands-resort-spa-by-anantara',
        name: 'Desert Islands Resort & Spa by Anantara',
        location: 'Sir Bani Yas Island, UAE',
        description: 'A resort rich in wildlife, historical sites, and adventure activities.',
        price: 9800,
        originalPrice: 11600,
        discount: 16,
        hotel: { name: 'Desert Islands Resort & Spa', description: 'Wildlife and historical adventures' },
        imageId: 'uae-desert-islands'
    },
    {
        id: '39',
        slug: 'qasr-al-sarab-desert-resort-by-anantara',
        name: 'Qasr Al Sarab Desert Resort by Anantara',
        location: 'Abu Dhabi, UAE',
        description: 'The quintessential desert luxury experience, with camel riding across majestic dunes.',
        price: 10600,
        originalPrice: 12600,
        discount: 16,
        hotel: { name: 'Qasr Al Sarab', description: 'Luxury desert dune experience' },
        imageId: 'uae-qasr-al-sarab'
    },

    // Qatar
    {
        id: '40',
        slug: 'banana-island-resort-doha-by-anantara',
        name: 'Banana Island Resort Doha by Anantara',
        location: 'Doha, Qatar',
        description: 'A private island wellness sanctuary located just off the coast of Doha.',
        price: 9200,
        originalPrice: 10800,
        discount: 15,
        hotel: { name: 'Banana Island Resort Doha', description: 'Private island wellness sanctuary' },
        imageId: 'qatar-banana-island'
    },

    // Oman
    {
        id: '41',
        slug: 'anantara-al-jabal-al-akhdar-resort',
        name: 'Anantara Al Jabal Al Akhdar Resort',
        location: 'Jabal Akhdar, Oman',
        description: 'High-mountain luxury offering dramatic canyon views and a cool, serene climate.',
        price: 9400,
        originalPrice: 11000,
        discount: 15,
        hotel: { name: 'Anantara Al Jabal Al Akhdar', description: 'Luxury resort with canyon views' },
        imageId: 'oman-jabal-akhdar'
    },

    // Indian Ocean
    // Seychelles
    {
        id: '42',
        slug: 'anantara-maia-seychelles-villas',
        name: 'Anantara Maia Seychelles Villas',
        location: 'Mahé, Seychelles',
        description: 'Exquisite private hillside villas on Mahé island, offering unparalleled luxury and seclusion.',
        price: 14000,
        originalPrice: 17000,
        discount: 18,
        hotel: { name: 'Anantara Maia Seychelles', description: 'Private hillside villas on Mahé' },
        imageId: 'seychelles-maia'
    },

    // Mauritius
    {
        id: '43',
        slug: 'anantara-iko-mauritius-resort-villas',
        name: 'Anantara Iko Mauritius Resort & Villas',
        location: 'Le Chaland, Mauritius',
        description: 'A beachfront resort infused with local culture, featuring a world-class spa.',
        price: 8800,
        originalPrice: 10400,
        discount: 15,
        hotel: { name: 'Anantara Iko Mauritius', description: 'Beachfront resort with local culture' },
        imageId: 'mauritius-iko'
    },

    // Africa
    // Mozambique
    {
        id: '44',
        slug: 'anantara-bazaruto-island-resort',
        name: 'Anantara Bazaruto Island Resort',
        location: 'Bazaruto Archipelago, Mozambique',
        description: 'A private island resort within a protected marine reserve, offering pristine beaches and luxury villas.',
        price: 11600,
        originalPrice: 14000,
        discount: 17,
        hotel: { name: 'Anantara Bazaruto Island', description: 'Private island in a marine reserve' },
        imageId: 'mozambique-bazaruto'
    },
    {
        id: '45',
        slug: 'anantara-medjumbe-island-resort',
        name: 'Anantara Medjumbe Island Resort',
        location: 'Quirimbas Archipelago, Mozambique',
        description: 'A tiny private island offering the ultimate castaway luxury for an intimate escape.',
        price: 13000,
        originalPrice: 15600,
        discount: 17,
        hotel: { name: 'Anantara Medjumbe Island', description: 'Tiny private island castaway luxury' },
        imageId: 'mozambique-medjumbe'
    },

    // Zambia
    {
        id: '46',
        slug: 'the-royal-livingstone-victoria-falls-zambia-hotel-by-anantara',
        name: 'The Royal Livingstone Victoria Falls Zambia Hotel by Anantara',
        location: 'Victoria Falls, Zambia',
        description: 'Colonial-style elegance on the riverfront, just steps from the magnificent Victoria Falls.',
        price: 9800,
        originalPrice: 11600,
        discount: 16,
        hotel: { name: 'The Royal Livingstone', description: 'Riverfront elegance near Victoria Falls' },
        imageId: 'zambia-victoria-falls'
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
  '6': [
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
      { day: 2, title: 'Tour of the Falls', description: 'Take a guided walking tour of the awe-inspiring Victoria Falls.' },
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
