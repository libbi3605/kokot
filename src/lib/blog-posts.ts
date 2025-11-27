import placeholderData from './placeholder-images.json';

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  author: string;
  date: string; // YYYY-MM-DD
  excerpt: string;
  content: string; // Using string for simplicity, can be Markdown
  imageId: string;
  image?: { imageUrl: string; description: string; imageHint: string };
};

const blogPostsData: Omit<BlogPost, 'image'>[] = [
  {
    id: '1',
    slug: 'ultimate-guide-maldives-all-inclusive-resorts',
    title: 'The Ultimate Guide to All-Inclusive Luxury in the Maldives',
    author: 'Elena Schmidt',
    date: '2024-07-28',
    imageId: 'blog-maldives-guide',
    excerpt: 'Dreaming of overwater bungalows and turquoise waters? Discover why an all-inclusive package is the only way to experience the Maldives and how to choose the perfect resort for your escape.',
    content: `
<p class="lead">The Maldives. The name alone conjures images of pristine white-sand beaches, crystal-clear turquoise lagoons, and luxurious overwater villas. It's the pinnacle of tropical paradise, a destination that consistently tops bucket lists for honeymooners, families, and solo travelers alike. But to truly unlock the effortless bliss this island nation offers, there's one phrase you need to know: <strong>all-inclusive</strong>.</p>

<h3 class="font-headline text-2xl font-bold mt-8 mb-4">Why All-Inclusive is a Game-Changer in the Maldives</h3>
<p>Unlike other destinations where you might explore local towns for meals, Maldivian resorts are typically situated on their own private islands. This means all dining, activities, and amenities are resort-based. An all-inclusive package from Exotic Escapes simplifies your journey by bundling everything into one transparent price.</p>
<ul class="list-disc list-inside space-y-2 my-4">
    <li><strong>No Hidden Costs:</strong> From gourmet meals and premium beverages to water sports and excursions, your costs are covered. No surprise bills at checkout.</li>
    <li><strong>Ultimate Convenience:</strong> Leave your wallet in the villa. Everything you need is at your fingertips, allowing you to fully immerse yourself in the experience.</li>
    <li><strong>Curated Experiences:</strong> Our packages often include exclusive perks like sunset dolphin cruises, guided snorkeling tours, and complimentary spa treatments.</li>
</ul>

<h3 class="font-headline text-2xl font-bold mt-8 mb-4">Choosing Your Perfect Maldivian Haven</h3>
<p>With over 150 resorts, picking the right one can be daunting. At Exotic Escapes, we've done the hard work for you, handpicking only the most exceptional properties. Consider what matters most to you:</p>
<ul class="list-disc list-inside space-y-2 my-4">
    <li><strong>For Romance:</strong> Resorts like Anantara Veli are adult-only, offering intimate settings and unparalleled privacy.</li>
    <li><strong>For Families:</strong> Anantara Dhigu provides spacious family villas and a fantastic kids' club to keep everyone entertained.</li>
    <li><strong>For Ultimate Luxury:</strong> The Anantara Kihavah Villas, located in a UNESCO Biosphere Reserve, offer an underwater restaurant and some of the most spectacular villas in the world.</li>
</ul>
<p class="mt-4">Ready to find your personal paradise? <a href="/destinations#maldives" class="text-primary underline">Explore our curated collection of Maldives packages</a> and let your journey begin. With direct flights from Germany and all details handled, your dream vacation is just a click away.</p>
`,
  },
  {
    id: '2',
    slug: 'how-ai-is-revolutionizing-luxury-travel-planning',
    title: 'No More Guesswork: How AI is Crafting Your Dream Vacation',
    author: 'Lars Meier',
    date: '2024-07-22',
    imageId: 'blog-ai-quiz',
    excerpt: 'Tired of endless scrolling for vacation ideas? Learn how Exotic Escapes\' AI Travel Style Quiz analyzes your unique preferences to recommend the perfect destination, saving you time and unlocking exclusive discounts.',
    content: `
<p class="lead">In the age of information overload, planning a vacation can feel less like an exciting prelude and more like a full-time research project. We scroll through countless blogs, reviews, and travel sites, often ending up more confused than when we started. What if you could skip the guesswork and get straight to your perfect, personalized travel recommendation? That's exactly what our <strong>AI Travel Style Quiz</strong> is designed to do.</p>

<h3 class="font-headline text-2xl font-bold mt-8 mb-4">The Magic Behind the Machine</h3>
<p>Our proprietary AI quiz is more than just a simple questionnaire. It's a sophisticated tool that acts as your personal travel consultant. By answering a few simple, intuitive questions about your ideal vacation pace, preferred scenery, and travel priorities, you provide our AI with the data it needs to work its magic.</p>
<p class="mt-4">The algorithm analyzes your responses against our entire portfolio of curated destinations and experiences. It doesn't just match keywords; it understands nuances. It knows that a desire for "relaxation" and "culture" might point to a serene riverside resort in Chiang Mai, while a love for "adventure" and "wildlife" could lead you to the majestic Victoria Falls in Zambia.</p>

<h3 class="font-headline text-2xl font-bold mt-8 mb-4">Benefits of an AI-Powered Approach</h3>
<ul class="list-disc list-inside space-y-2 my-4">
    <li><strong>Hyper-Personalization:</strong> Receive recommendations that genuinely align with your travel DNA, not just popular trends.</li>
    <li><strong>Discover Hidden Gems:</strong> Our AI might suggest a destination you'd never considered, opening up a world of new possibilities.</li>
    <li><strong>Save Time & Reduce Stress:</strong> Condense hours of research into a 2-minute quiz.</li>
    <li><strong>Unlock Exclusive Discounts:</strong> As a thank you for using the quiz, we offer a special, personalized discount on your AI-recommended packages.</li>
</ul>

<p class="mt-4">The future of travel planning is here. It's smarter, faster, and more personal than ever before. Stop scrolling and start dreaming. <a href="/travel-style-quiz" class="text-primary underline">Take the AI Travel Style Quiz today</a> and let us find your perfect escape.</p>
`,
  },
  {
    id: '3',
    slug: 'first-timers-safari-guide-zambia',
    title: 'Beyond the Big Five: A First-Timer\'s Safari Guide to Zambia',
    author: 'Valerie Dubois',
    date: '2024-07-15',
    imageId: 'blog-zambia-safari',
    excerpt: 'An African safari is the trip of a lifetime. Forget the crowds and discover Zambia, the hidden gem of authentic, water-based safaris and home to the spectacular Victoria Falls. Here’s what you need to know.',
    content: `
<p class="lead">When you picture an African safari, you might imagine dusty jeeps traversing the plains of the Serengeti. But what if we told you there’s a place where luxury meets raw wilderness, where you can watch elephants from a river cruise and stand in awe of one of the world's seven natural wonders? Welcome to Zambia.</p>

<h3 class="font-headline text-2xl font-bold mt-8 mb-4">Why Choose Zambia for Your First Safari?</h3>
<p>Zambia offers a more intimate and authentic safari experience compared to its more famous neighbors. It's the birthplace of the walking safari and renowned for its pristine national parks and water-based game viewing along the mighty Zambezi River.</p>
<p class="mt-4">Our premier destination in Zambia, <a href="/destinations/the-royal-livingstone-victoria-falls-zambia-hotel-by-anantara" class="text-primary underline">The Royal Livingstone Hotel by Anantara</a>, places you directly on the banks of the Zambezi, just steps away from the magnificent Victoria Falls. Here, luxury isn't just about fine dining; it's about giraffes grazing on the hotel lawn as you sip your morning coffee.</p>

<h3 class="font-headline text-2xl font-bold mt-8 mb-4">Must-Do Experiences in Zambia</h3>
<ul class="list-disc list-inside space-y-2 my-4">
    <li><strong>Victoria Falls:</strong> Known locally as "Mosi-oa-Tunya" (The Smoke that Thunders), the sheer scale and power of the falls are breathtaking. Our packages include unlimited access.</li>
    <li>-<strong>Zambezi River Cruise:</strong> A sunset cruise is non-negotiable. Watch hippos, crocodiles, and elephants as you enjoy cocktails and canapés.</li>
    <li><strong>Livingstone Island:</strong> For the truly adventurous, take a trip to the island on the lip of the falls and swim in Devil's Pool (seasonal), a natural infinity pool on the edge of the abyss.</li>
    <li><strong>Game Drives:</strong> Explore Mosi-oa-Tunya National Park to spot rhinos, buffalo, and a rich array of birdlife.</li>
</ul>
<p class="mt-4">An Exotic Escapes package to Zambia handles all the complex logistics, from your international flights from Europe to the local transfers and curated tours. All you need to do is pack your binoculars and prepare for an adventure you will never forget. It’s the perfect blend of high-end comfort and untamed nature.</p>
`,
  },
  {
    id: '4',
    slug: 'true-value-of-all-inclusive-luxury',
    title: 'The True Value of All-Inclusive: Why It\'s More Than Just Food and Drink',
    author: 'Hans Richter',
    date: '2024-07-10',
    imageId: 'blog-all-inclusive-value',
    excerpt: 'Is an all-inclusive luxury package worth it? We break down the real value, from financial transparency to the priceless commodity of a truly stress-free vacation where every detail is handled.',
    content: `
<p class="lead">The term "all-inclusive" is often associated with buffet lines and watered-down cocktails. But in the world of luxury travel, it means something entirely different. At Exotic Escapes, an all-inclusive package is your key to a seamless, stress-free, and truly priceless vacation experience. Let's explore the true value that goes far beyond just the food and drink.</p>

<h3 class="font-headline text-2xl font-bold mt-8 mb-4">The Luxury of Not Thinking</h3>
<p>The most significant benefit of our all-inclusive model is the freedom from decision fatigue. From the moment you book, the big and small decisions are taken care of.</p>
<ul class="list-disc list-inside space-y-2 my-4">
    <li><strong>No Price-Checking Menus:</strong> Order what you want, when you want, without a second thought about the cost. Want to try the lobster? Go for it. Another glass of champagne? It's yours.</li>
    <li><strong>Seamless Transitions:</strong> Your flights from Germany, private airport transfers, and check-in process are all orchestrated behind the scenes. You simply move from one moment of bliss to the next.</li>
    <li><strong>Curated Itineraries:</strong> We don't just give you a room; we give you an experience. Our packages include thoughtfully selected activities, from spa treatments to cultural tours, ensuring you experience the best of the destination.</li>
</ul>

<h3 class="font-headline text-2xl font-bold mt-8 mb-4">Financial Clarity and Peace of Mind</h3>
<p>A luxury vacation is an investment. Our all-inclusive pricing provides complete financial transparency from the start.</p>
<p class="mt-4">You know the total cost of your trip before you leave home, making budgeting simple. This approach eliminates the risk of unexpected expenses and allows you to relax completely, knowing that there won't be a hefty bill waiting for you at checkout. This peace of mind is, for many, the greatest luxury of all.</p>

<p class="mt-4">When you book with Exotic Escapes, you're not just buying a trip; you're investing in the freedom to enjoy every moment. <a href="/destinations" class="text-primary underline">Browse our destinations</a> and discover the profound difference of a truly all-inclusive luxury journey.</p>
`,
  },
  {
    id: '5',
    slug: 'luxury-travel-packing-guide',
    title: 'The Art of Packing: A Luxury Traveler’s Guide to a Stress-Free Getaway',
    author: 'Sofia Rossi',
    date: '2024-07-05',
    imageId: 'blog-packing-tips',
    excerpt: 'You’ve booked your dream trip. Now what to pack? Our guide helps you curate the perfect wardrobe for a luxury escape, blending style, comfort, and practicality for any destination.',
    content: `
<p class="lead">Packing for a luxury vacation is an art form. It's about curating a selection of items that are stylish, versatile, and practical, ensuring you're perfectly attired for every moment, from a casual beach breakfast to an elegant evening dinner. Here's our guide to packing smart for your next Exotic Escape.</p>

<h3 class="font-headline text-2xl font-bold mt-8 mb-4">The Foundation: Quality over Quantity</h3>
<p>The key to luxury packing is to focus on high-quality, versatile pieces. Choose fabrics that travel well and feel great against the skin, like linen, silk blends, and high-quality cotton.</p>
<ul class="list-disc list-inside space-y-2 my-4">
    <li><strong>Resort Wear:</strong> For beach destinations like the Maldives or Seychelles, pack stylish swimwear, elegant cover-ups (kaftans or linen shirts), and comfortable sandals.</li>
    <li><strong>Evening Attire:</strong> Most of our partner resorts have a "smart casual" dress code for dinner. For men, this means tailored trousers or chinos and a collared shirt. For women, a chic sundress, a stylish jumpsuit, or a silk top with wide-leg trousers works perfectly.</li>
    <li><strong>Adventure Gear:</strong> If your trip includes activities like a safari in Zambia or hiking in Oman, pack neutral-colored, lightweight clothing, comfortable walking shoes, and a hat.</li>
</ul>

<h3 class="font-headline text-2xl font-bold mt-8 mb-4">The Essentials You Can't Forget</h3>
<p>Beyond clothing, a few key items will elevate your travel experience.</p>
<ul class="list-disc list-inside space-y-2 my-4">
    <li><strong>Travel Documents:</strong> Keep your passport, visa, and travel confirmations in a stylish travel wallet.</li>
    <li>-<strong>Sun Protection:</strong> A high-quality, broad-spectrum sunscreen, a chic pair of sunglasses, and a wide-brimmed hat are non-negotiable.</li>
    <li>-<strong>A Good Book:</strong> Whether by the pool or on a long flight, a captivating book is the perfect travel companion.</li>
    <li><strong>Portable Charger:</strong> Keep your devices powered up to capture all those unforgettable moments.</li>
</ul>
<p class="mt-4">Remember, our all-inclusive packages mean you don't have to worry about packing basic toiletries, as our partner resorts provide premium amenities. With a well-packed bag, you'll arrive ready to relax, explore, and indulge from the moment you land. Happy travels!</p>
`,
  },
  {
    id: '6',
    slug: 'why-germany-is-perfect-hub-for-exotic-travel',
    title: 'From Berlin to Bangkok: Why Germany is the Perfect Hub for Global Travel',
    author: 'Klaus Mueller',
    date: '2024-06-28',
    imageId: 'blog-german-traveler',
    excerpt: 'With world-class airports and direct connections, travelers from Germany are perfectly positioned to explore the globe. Discover how Exotic Escapes leverages this advantage to offer seamless, all-inclusive journeys.',
    content: `
<p class="lead">For the discerning traveler based in Germany, the world is remarkably accessible. With major international hubs like Frankfurt (FRA), Munich (MUC), and Berlin (BER), you are perfectly positioned to embark on journeys to the most remote and beautiful corners of the globe with unparalleled convenience. At Exotic Escapes, we've built our entire model around this strategic advantage.</p>

<h3 class="font-headline text-2xl font-bold mt-8 mb-4">The Advantage of German Hubs</h3>
<p>German airports are renowned for their efficiency, connectivity, and premium services. This allows us to create travel packages that minimize layovers and maximize your vacation time.</p>
<ul class="list-disc list-inside space-y-2 my-4">
    <li><strong>Direct Flights:</strong> We specialize in packages that include direct or one-stop flights to destinations like the Maldives, Thailand, and the UAE, turning a long journey into a comfortable and seamless experience.</li>
    <li><strong>Lufthansa & Star Alliance:</strong> Leveraging our partnerships, we offer premium cabin experiences, lounge access, and streamlined connections, starting your luxury vacation before you even arrive.</li>
    <li><strong>European Reach:</strong> While we are a German company, we extend our services to major nearby hubs like Vienna, Zurich, and Amsterdam, providing the same level of seamless service to our neighbors.</li>
</ul>

<h3 class="font-headline text-2xl font-bold mt-8 mb-4">A Truly End-to-End Service</h3>
<p>Our commitment is to provide a complete "door-to-paradise" service. When you book an all-inclusive package with us, your journey from Germany is an integral part of the luxury experience. We handle the flight logistics, the airport transfers, and ensure every connection is smooth. You don't have to worry about coordinating different bookings or managing tight layovers.</p>

<p class="mt-4">From your home in Europe to a private villa in the Seychelles, the journey should be as relaxing and enjoyable as the destination itself. That's the promise of Exotic Escapes. <a href="/" class="text-primary underline">Start planning your next adventure</a> and experience the difference of a journey perfected from the start.</p>
`,
  },
];

export function getBlogPosts(): BlogPost[] {
  return blogPostsData.map((p) => ({
    ...p,
    image: placeholderData.placeholderImages.find(img => img.id === p.imageId)
  }));
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  const post = blogPostsData.find((p) => p.slug === slug);
  if (!post) {
    return undefined;
  }
  return {
    ...post,
    image: placeholderData.placeholderImages.find(img => img.id === post.imageId)
  };
}