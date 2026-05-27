import React from 'react';
import PostCard, { CommentItem } from './PostCard';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

interface FeedProps {
  posts: Array<{
    id: number;
    title: string;
    author: { name: string; role: string; avatar?: string };
    content: string;
    tags?: string[];
    likes: number;
    liked?: boolean;
    bookmarked?: boolean;
    createdAt?: number;
    comments: CommentItem[];
    image?: string;
  }>;
  updatePost: (post: any) => void;
}

const Feed: React.FC<FeedProps> = ({ posts, updatePost }) => {
  const { user } = useAuth();

  const handleLike = (id: number) => {
    const post = posts.find(p => p.id === id);
    if (post) {
      const isAlreadyLiked = post.liked;
      updatePost({
        ...post,
        liked: !isAlreadyLiked,
        likes: isAlreadyLiked ? Math.max(0, post.likes - 1) : post.likes + 1
      });
    }
  };

  const handleBookmark = (id: number) => {
    const post = posts.find(p => p.id === id);
    if (post) {
      const isAlreadyBookmarked = post.bookmarked;
      updatePost({
        ...post,
        bookmarked: !isAlreadyBookmarked
      });
      if (!isAlreadyBookmarked) {
        toast.success('Post saved to bookmarks!');
      } else {
        toast.info('Post removed from bookmarks.');
      }
    }
  };

  const handleAddComment = (id: number, text: string) => {
    if (!user) return;
    const post = posts.find(p => p.id === id);
    if (post) {
      const newComment: CommentItem = {
        id: Date.now(),
        authorName: user.name,
        role: user.role,
        avatar: user.avatar,
        content: text
      };
      updatePost({
        ...post,
        comments: [...post.comments, newComment]
      });
    }
  };

  return (
    <section className="py-2">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-foreground/80">
          Professional Feed
        </h2>
        <span className="text-xs font-semibold text-muted-foreground bg-muted px-2 py-1 rounded-full">
          {posts.length} Active Posts
        </span>
      </div>

      <div className="grid gap-6 grid-cols-1">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            id={post.id}
            title={post.title}
            author={post.author}
            content={post.content}
            tags={post.tags ?? []}
            likes={post.likes}
            liked={post.liked}
            bookmarked={post.bookmarked}
            createdAt={post.createdAt}
            comments={post.comments}
            onLike={() => handleLike(post.id)}
            onBookmark={() => handleBookmark(post.id)}
            onAddComment={(text) => handleAddComment(post.id, text)}
          />
        ))}
      </div>
    </section>
  );
};

export default Feed;
