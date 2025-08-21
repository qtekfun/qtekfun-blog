import PostList from '@/components/post-list';
import { getSortedPostsData } from '@/lib/posts';

export default function Home() {
  const allPosts = getSortedPostsData();

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">
          Welcome to AstroJournal
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-xl">
          A personal blog about space, code, and everything in between.
        </p>
      </div>
      <PostList posts={allPosts} />
    </div>
  );
}
