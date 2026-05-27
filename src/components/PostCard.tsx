import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Heart, MessageCircle, Send, Bookmark, Share2, MoreHorizontal, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import { formatDistanceToNow } from 'date-fns';

export interface CommentItem {
  id: number;
  authorName: string;
  role: string;
  avatar: string;
  content: string;
}

interface PostCardProps {
  id: number;
  title: string;
  author: { name: string; role: string; avatar?: string };
  content: string;
  tags?: string[];
  likes?: number;
  liked?: boolean;
  bookmarked?: boolean;
  createdAt?: number;
  comments?: CommentItem[];
  onLike?: () => void;
  onAddComment?: (text: string) => void;
  onBookmark?: () => void;
}

const PostCard: React.FC<PostCardProps> = ({
  title,
  author,
  content,
  tags = [],
  likes = 0,
  liked = false,
  bookmarked = false,
  createdAt,
  comments = [],
  onLike,
  onAddComment,
  onBookmark
}) => {
  const { user } = useAuth();
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [commentInput, setCommentInput] = useState('');

  const submitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim() || !onAddComment) return;
    onAddComment(commentInput.trim());
    setCommentInput('');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      toast.success('Link copied to clipboard!');
    });
  };

  const timeAgo = createdAt
    ? formatDistanceToNow(new Date(createdAt), { addSuffix: true })
    : null;

  return (
    <Card className="film-card h-full flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-0.5">
      <div>
        <CardHeader className="flex flex-col space-y-3 pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Avatar className="h-11 w-11 border-2 border-primary/20 hover:scale-105 transition-transform duration-200 shrink-0 shadow-md">
                <AvatarImage src={author.avatar} alt={author.name} />
                <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                  {author.name.substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <CardTitle className="text-sm font-bold truncate">{author.name}</CardTitle>
                <p className="text-xs text-muted-foreground truncate">{author.role}</p>
                {timeAgo && (
                  <p className="text-[10px] text-muted-foreground/70 flex items-center gap-1 mt-0.5">
                    <Clock className="h-2.5 w-2.5" /> {timeAgo}
                  </p>
                )}
              </div>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
          <h2 className="text-lg font-bold tracking-tight leading-snug line-clamp-2">{title}</h2>
        </CardHeader>

        <CardContent className="text-sm text-foreground/80 pb-4">
          <p className="line-clamp-4 mb-3 leading-relaxed">{content}</p>
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag, i) => (
              <Badge
                key={i}
                variant="outline"
                className="text-xs hover:bg-primary/10 hover:border-primary/40 transition-colors cursor-pointer"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </div>

      <div className="border-t border-border/30">
        {/* Stats row */}
        <div className="flex items-center justify-between px-4 py-1.5 text-[11px] text-muted-foreground">
          <span>{likes} likes</span>
          <button
            onClick={() => setIsCommentsOpen(!isCommentsOpen)}
            className="hover:text-foreground transition-colors"
          >
            {comments.length} {comments.length === 1 ? 'comment' : 'comments'}
          </button>
        </div>

        {/* Action buttons */}
        <CardFooter className="flex justify-between items-center py-1.5 px-2 border-t border-border/20">
          <Button
            variant="ghost"
            size="sm"
            className={`flex items-center gap-1.5 transition-all hover:scale-105 ${
              liked
                ? 'text-red-500 hover:text-red-600 hover:bg-red-500/5'
                : 'text-muted-foreground hover:text-red-500 hover:bg-red-500/5'
            }`}
            onClick={onLike}
          >
            <Heart className={`h-4 w-4 transition-all ${liked ? 'fill-red-500' : 'fill-none'}`} />
            <span className="text-xs font-semibold">{liked ? 'Liked' : 'Like'}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-1.5 text-muted-foreground hover:text-blue-500 hover:bg-blue-500/5 transition-all"
            onClick={() => setIsCommentsOpen(!isCommentsOpen)}
          >
            <MessageCircle className="h-4 w-4" />
            <span className="text-xs font-semibold">Comment</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className={`flex items-center gap-1.5 transition-all ${
              bookmarked
                ? 'text-primary hover:text-primary/80 hover:bg-primary/5'
                : 'text-muted-foreground hover:text-primary hover:bg-primary/5'
            }`}
            onClick={onBookmark}
          >
            <Bookmark className={`h-4 w-4 transition-all ${bookmarked ? 'fill-primary' : 'fill-none'}`} />
            <span className="text-xs font-semibold">{bookmarked ? 'Saved' : 'Save'}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-1.5 text-muted-foreground hover:text-green-500 hover:bg-green-500/5 transition-all"
            onClick={handleShare}
          >
            <Share2 className="h-4 w-4" />
            <span className="text-xs font-semibold">Share</span>
          </Button>
        </CardFooter>

        {/* Interactive comments panel */}
        {isCommentsOpen && (
          <div className="p-4 space-y-3 bg-muted/20 max-h-72 overflow-y-auto animate-in slide-in-from-bottom-2 duration-200 border-t border-border/20">
            {comments.length > 0 ? (
              <div className="space-y-3">
                {comments.map((comment) => (
                  <div key={comment.id} className="flex gap-2.5 text-xs items-start group">
                    <Avatar className="h-7 w-7 border border-primary/20 shrink-0 mt-0.5">
                      <AvatarImage src={comment.avatar} alt={comment.authorName} />
                      <AvatarFallback className="bg-primary/10 text-primary text-[10px]">
                        {comment.authorName.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-card border border-border/40 p-2.5 rounded-xl flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-bold text-foreground">{comment.authorName}</span>
                        <span className="text-[10px] text-muted-foreground">{comment.role}</span>
                      </div>
                      <p className="text-foreground/80 leading-relaxed break-words">{comment.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-muted-foreground text-center py-4">
                No comments yet — be the first to start the conversation!
              </p>
            )}

            {user && (
              <form onSubmit={submitComment} className="flex gap-2 items-center pt-2 border-t border-border/20">
                <Avatar className="h-7 w-7 border border-primary/20 shrink-0">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="bg-primary/10 text-primary text-[10px]">
                    {user.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <Input
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  placeholder="Write a comment…"
                  className="h-8 text-xs bg-background/60 focus-visible:ring-primary flex-1 rounded-full"
                />
                <Button type="submit" size="sm" className="h-8 px-3 text-xs bg-primary text-primary-foreground rounded-full">
                  Post
                </Button>
              </form>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};

export default PostCard;
