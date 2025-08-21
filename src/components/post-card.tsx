import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import type { PostData } from '@/lib/posts';

type PostCardProps = {
  post: Omit<PostData, 'content'>;
};

const PostCard = ({ post }: PostCardProps) => {
  return (
    <Card className="hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
      <CardHeader className="pb-2">
        <CardTitle className="font-headline text-xl">
          <Link href={`/blog/${post.id}`}>{post.title}</Link>
        </CardTitle>
        <CardDescription>
          {new Date(post.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-4">
        <p className="text-muted-foreground text-sm">{post.snippet}</p>
      </CardContent>
      <div className="p-4 pt-0">
        <Button asChild variant="ghost" size="sm" className="w-full justify-start px-2">
          <Link href={`/blog/${post.id}`}>
            Read More <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </Card>
  );
};

export default PostCard;
