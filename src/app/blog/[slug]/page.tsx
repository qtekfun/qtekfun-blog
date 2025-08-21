import { getPostData, getSortedPostsData } from '@/lib/posts';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import MarkdownRenderer from '@/components/markdown-renderer';
import SocialShare from '@/components/social-share';
import { Separator } from '@/components/ui/separator';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostData(params.slug);
  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }
  return {
    title: post.title,
    description: post.snippet,
  };
}

export async function generateStaticParams() {
    const posts = getSortedPostsData();
    return posts.map((post) => ({
      slug: post.id,
    }));
}

export default function Post({ params }: Props) {
  const post = getPostData(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="prose dark:prose-invert max-w-none mx-auto lg:prose-lg prose-headings:font-headline prose-h1:text-4xl prose-h1:md:text-5xl prose-a:text-primary hover:prose-a:text-accent prose-strong:text-foreground">
      <div className="mb-8 text-center">
        <h1 className="font-headline font-bold tracking-tight">{post.title}</h1>
        <p className="text-muted-foreground mt-2">
          {new Date(post.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>
      
      <MarkdownRenderer content={post.content} />

      <Separator className="my-8" />

      <div className="not-prose flex flex-col items-center gap-4">
        <p className="text-sm font-medium text-muted-foreground">Enjoyed this article? Share it!</p>
        <SocialShare slug={post.id} title={post.title} />
      </div>

    </article>
  );
}
