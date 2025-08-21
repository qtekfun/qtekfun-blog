"use client";

import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import PostCard from './post-card';
import type { PostData } from '@/lib/posts';
import { Search } from 'lucide-react';

type PostListProps = {
  posts: Omit<PostData, 'content'>[];
};

const PostList = ({ posts }: PostListProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    if (!searchQuery) {
      return posts;
    }
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.snippet.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [posts, searchQuery]);

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search articles..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 w-full max-w-sm"
        />
      </div>
      {filteredPosts.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground">No posts found.</p>
      )}
    </div>
  );
};

export default PostList;
