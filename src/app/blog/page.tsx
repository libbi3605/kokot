import Link from "next/link";
import Image from "next/image";
import { getBlogPosts } from "@/lib/blog-posts";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Rss, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function BlogPage() {
  const posts = getBlogPosts();
  const featuredPost = posts[0];
  const otherPosts = posts.slice(1);

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="text-center max-w-3xl mx-auto">
        <Rss className="mx-auto h-16 w-16 text-primary mb-6" />
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary">Travel Journeys: The Blog</h1>
        <p className="text-lg text-foreground/70 mt-4">
          Stories, tips, and inspiration from the world of luxury travel, curated by the experts at Exotic Escapes.
        </p>
      </div>
      
      {featuredPost && (
        <section className="mt-20">
          <Card className="overflow-hidden md:shadow-2xl border-primary/20 grid md:grid-cols-2 items-center">
            <div className="p-8 md:p-12 order-2 md:order-1">
              <Badge variant="outline" className="mb-4">Featured Story</Badge>
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4">
                <Link href={`/blog/${featuredPost.slug}`} className="hover:underline">
                  {featuredPost.title}
                </Link>
              </h2>
              <p className="text-foreground/70 text-lg mb-6">{featuredPost.excerpt}</p>
              <div className="flex items-center justify-between text-sm text-muted-foreground mb-8">
                <span>By {featuredPost.author}</span>
                <span>{new Date(featuredPost.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <Button asChild size="lg">
                <Link href={`/blog/${featuredPost.slug}`}>
                  Read Full Story <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="order-1 md:order-2 h-64 md:h-full relative min-h-[300px]">
              {featuredPost.image && (
                <Image 
                  src={featuredPost.image.imageUrl}
                  alt={featuredPost.image.description}
                  fill
                  className="object-cover"
                />
              )}
            </div>
          </Card>
        </section>
      )}

      <section className="mt-24">
        <h3 className="font-headline text-4xl font-bold mb-12 text-center text-primary/90">Latest Articles</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {otherPosts.map((post) => (
            <Card key={post.id} className="flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-primary/20 hover:border-primary/50 hover:-translate-y-2">
              {post.image && (
                <Link href={`/blog/${post.slug}`} className="block relative h-56 w-full">
                  <Image
                    src={post.image.imageUrl}
                    alt={post.image.description}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
              )}
              <CardHeader>
                <h4 className="font-headline text-xl font-bold text-primary leading-tight">
                   <Link href={`/blog/${post.slug}`} className="hover:underline">
                    {post.title}
                   </Link>
                </h4>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-foreground/70 text-sm line-clamp-3">{post.excerpt}</p>
              </CardContent>
              <div className="p-6 pt-2 flex items-center justify-between text-xs text-muted-foreground">
                <span>By {post.author}</span>
                <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
