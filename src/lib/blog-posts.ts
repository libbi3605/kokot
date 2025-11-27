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
