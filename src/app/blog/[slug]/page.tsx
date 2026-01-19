'use client';

import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import { getBlogPostBySlug } from '@/lib/blog-posts';
import { Calendar, User } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug as string;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div>
      <div className="relative h-[60vh] w-full overflow-hidden">
        {post.image && (
          <Image
            src={post.image.imageUrl}
            alt={post.image.description}
            fill
            className="object-cover animate-kenburns"
            priority
            data-ai-hint={post.image.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-black/30 flex items-end">
          <div className="container mx-auto px-4 py-12 text-white">
            <h1 className="font-headline text-4xl md:text-6xl drop-shadow-lg font-light">{post.title}</h1>
            <div className="flex items-center text-lg mt-4 space-x-6 drop-shadow-md">
                <div className='flex items-center gap-2'>
                    <User className="w-5 h-5 text-primary" />
                    <span>{post.author}</span>
                </div>
                 <div className='flex items-center gap-2'>
                    <Calendar className="w-5 h-5 text-primary" />
                    <span>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <article className="prose prose-lg dark:prose-invert max-w-4xl mx-auto">
            <div dangerouslySetInnerHTML={{ __html: post.content }} className="space-y-6" />
        </article>
        
        <div className="max-w-4xl mx-auto mt-16 text-center">
            <hr className="border-primary/20 mb-8" />
            <h3 className="font-headline text-2xl font-bold text-primary mb-4">Ready for Your Own Story?</h3>
            <p className="text-foreground/70 mb-6">Let us craft your next unforgettable journey. Explore our curated destinations and start planning your escape.</p>
            <Button asChild size="lg">
                <Link href="/destinations">Explore All Packages</Link>
            </Button>
        </div>
      </div>
    </div>
  );
}
