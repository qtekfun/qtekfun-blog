import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import type { PostData } from '@/lib/posts';

type PostCardProps = {
  post: Omit<PostData, 'content'>;
};

const PostCard = ({ post }: PostCardProps) => {
  return (
    <Card className="hover:shadow-md transition-shadow duration-300">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">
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
      <CardFooter className="flex justify-between items-center">
        <p className="text-muted-foreground text-sm flex-1 mr-4">{post.snippet}</p>
        <Button asChild variant="ghost" size="sm">
          <Link href={`/blog/${post.id}`}>
            Read More <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PostCard;
