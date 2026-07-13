import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  Heart, MessageCircle, Send, Bookmark, Share2, 
  MoreHorizontal, Clock, UserPlus, UserCheck, 
  Handshake, ShieldCheck, Film, Eye, Play, Award 
} from 'lucide-react';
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
  category?: 'acting' | 'story' | 'design' | 'cinematography';
  emotion?: string;
  genre?: string;
  synopsis?: string;
  scriptPreview?: string;
  copyrightId?: string;
  designType?: string;
  designImage?: string;
  cameraDetails?: string;
  videoUrl?: string;
  colorPalette?: string[];
  onLike?: () => void;
  onAddComment?: (text: string) => void;
  onBookmark?: () => void;
}

const PostCard: React.FC<PostCardProps> = ({
  id,
  title,
  author,
  content,
  tags = [],
  likes = 0,
  liked = false,
  bookmarked = false,
  createdAt,
  comments = [],
  category = 'acting',
  emotion,
  genre,
  synopsis,
  scriptPreview,
  copyrightId,
  designType,
  designImage,
  cameraDetails,
  videoUrl,
  colorPalette,
  onLike,
  onAddComment,
  onBookmark
}) => {
  const { user } = useAuth();
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [isFollowed, setIsFollowed] = useState(false);
  const [showCollabDialog, setShowCollabDialog] = useState(false);
  const [collabPitch, setCollabPitch] = useState('');
  const [isPlayingReel, setIsPlayingReel] = useState(false);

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

  const handleFollow = () => {
    setIsFollowed(!isFollowed);
    if (!isFollowed) {
      toast.success(`You are now following ${author.name}`);
    } else {
      toast.info(`Stopped following ${author.name}`);
    }
  };

  const handleSendPitch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!collabPitch.trim()) return;
    toast.loading("Sending professional collaboration pitch...");
    setTimeout(() => {
      toast.dismiss();
      toast.success(`Pitch successfully sent to ${author.name}! They will get back to you in Inbox.`);
      setCollabPitch('');
      setShowCollabDialog(false);
    }, 1200);
  };

  const timeAgo = createdAt
    ? formatDistanceToNow(new Date(createdAt), { addSuffix: true })
    : null;

  return (
    <Card className="film-card h-full flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-0.5 border border-white/5 bg-card/45 backdrop-blur-xl">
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
                <div className="flex items-center gap-1.5">
                  <CardTitle className="text-sm font-bold truncate">{author.name}</CardTitle>
                  <button 
                    onClick={handleFollow}
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 transition-all ${
                      isFollowed 
                        ? 'bg-primary/20 text-primary' 
                        : 'bg-white/5 text-muted-foreground hover:text-foreground hover:bg-white/10'
                    }`}
                  >
                    {isFollowed ? (
                      <>
                        <UserCheck className="h-2.5 w-2.5" /> Following
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-2.5 w-2.5" /> Follow
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-muted-foreground truncate">{author.role}</p>
                {timeAgo && (
                  <p className="text-[10px] text-muted-foreground/70 flex items-center gap-1 mt-0.5">
                    <Clock className="h-2.5 w-2.5" /> {timeAgo}
                  </p>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-1.5 shrink-0">
              <Badge variant="secondary" className="capitalize text-[9px] font-bold tracking-wider py-0.5 px-2 bg-primary/10 text-primary border border-primary/20">
                {category}
              </Badge>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <h2 className="text-base font-extrabold tracking-tight leading-snug line-clamp-2 text-foreground">{title}</h2>
        </CardHeader>

        <CardContent className="text-xs text-foreground/80 pb-4 space-y-4">
          <p className="line-clamp-4 leading-relaxed">{content}</p>

          {/* CATEGORY SPECIFIC RENDERING */}
          {category === 'acting' && (
            <div className="space-y-3">
              {emotion && (
                <div className="flex items-center gap-1.5 bg-white/5 border border-white/5 px-2.5 py-1.5 rounded-xl">
                  <span className="text-[10px] uppercase font-bold text-accent shrink-0">Emotion Portrayed:</span>
                  <span className="text-[11px] text-white/95 italic font-semibold">{emotion}</span>
                </div>
              )}
              {/* Monologue Video Mock */}
              <div 
                className="relative aspect-video rounded-2xl overflow-hidden bg-background border border-white/5 flex flex-col items-center justify-center p-4 cursor-pointer group shadow-inner"
                onClick={() => setIsPlayingReel(!isPlayingReel)}
              >
                {isPlayingReel ? (
                  <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center space-y-2">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse absolute top-3 right-3" />
                    <span className="text-[10px] font-mono text-white/70 animate-pulse">Playing acting_reel_draft.mp4...</span>
                    <p className="text-[11px] text-muted-foreground italic font-semibold text-center px-6">"Arthur... I never meant to trigger the alarm. It was an echo."</p>
                    <Button size="sm" variant="outline" className="text-[10px] h-7 px-3 rounded-xl border-white/10 hover:bg-white/5 text-white">Pause</Button>
                  </div>
                ) : (
                  <>
                    <img 
                      src="https://images.unsplash.com/photo-1518173946687-a4c8a383392f?w=600&auto=format&fit=crop&q=80" 
                      alt="Reel scene"
                      className="absolute inset-0 w-full h-full object-cover opacity-45 group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                    <div className="relative z-10 bg-primary/95 text-white p-3.5 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="h-6 w-6 fill-current" />
                    </div>
                    <span className="absolute bottom-3 left-3 text-[9px] font-bold tracking-widest text-white bg-black/60 px-2 py-0.5 rounded uppercase">ACTING REEL</span>
                  </>
                )}
              </div>
            </div>
          )}

          {category === 'story' && (
            <div className="space-y-3 bg-white/2 border border-white/5 rounded-2xl p-4 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                <div className="flex items-center gap-1">
                  <Badge variant="outline" className="text-[9px] uppercase font-bold tracking-wider text-accent border-accent/20 bg-accent/5">
                    {genre || 'Drama'}
                  </Badge>
                </div>
                {copyrightId ? (
                  <div className="flex items-center gap-1.5 text-green-400 font-extrabold text-[9px] uppercase tracking-wider bg-green-500/10 border border-green-500/25 py-0.5 px-2 rounded-md">
                    <ShieldCheck className="h-3.5 w-3.5" /> Copyrighted
                  </div>
                ) : (
                  <div className="text-muted-foreground font-semibold text-[9px] uppercase tracking-wider bg-white/5 border border-white/5 py-0.5 px-2 rounded-md">
                    Uncopyrighted Draft
                  </div>
                )}
              </div>

              {synopsis && (
                <div className="space-y-1">
                  <span className="text-[9px] uppercase font-bold text-muted-foreground block">Synopsis</span>
                  <p className="text-[11px] text-white/90 leading-relaxed font-semibold italic">"{synopsis}"</p>
                </div>
              )}

              {scriptPreview && (
                <div className="space-y-1">
                  <span className="text-[9px] uppercase font-bold text-muted-foreground block">Screenplay Preview</span>
                  <pre className="text-[10px] leading-relaxed bg-black/40 border border-white/5 p-3 rounded-xl font-mono text-muted-foreground overflow-x-auto whitespace-pre-wrap max-h-40">
                    {scriptPreview}
                  </pre>
                </div>
              )}
              {copyrightId && (
                <p className="text-[9px] text-muted-foreground/60 font-mono flex items-center justify-end gap-1">
                  Official ID: {copyrightId}
                </p>
              )}
            </div>
          )}

          {category === 'design' && (
            <div className="space-y-3">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-background border border-white/5 shadow-md">
                <img 
                  src={designImage || "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80"} 
                  alt="Production Design Set"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-3 left-3 text-[9px] font-bold tracking-widest text-white bg-black/60 px-2 py-0.5 rounded uppercase">
                  {designType || '3D Render'}
                </span>
              </div>
            </div>
          )}

          {category === 'cinematography' && (
            <div className="space-y-3">
              {/* Anamorphic Frame */}
              <div className="relative aspect-[2.35/1] rounded-2xl overflow-hidden bg-background border border-white/5 shadow-md">
                <img 
                  src={videoUrl || "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80"} 
                  alt="Anamorphic Frame"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-3 left-3 text-[9px] font-bold tracking-widest text-white bg-black/60 px-2 py-0.5 rounded uppercase flex items-center gap-1">
                  <Film className="h-3 w-3 text-accent" /> CINEMATOGRAPHY FRAME
                </span>
              </div>

              {cameraDetails && (
                <div className="flex items-center justify-between bg-white/2 border border-white/5 px-3 py-2 rounded-xl">
                  <div className="space-y-0.5">
                    <span className="text-[8px] uppercase tracking-wider text-muted-foreground block font-bold">Camera Specifications</span>
                    <span className="text-[10px] text-white/90 font-mono font-semibold">{cameraDetails}</span>
                  </div>
                  {colorPalette && colorPalette.length > 0 && (
                    <div className="flex items-center gap-1.5 bg-black/20 p-1.5 rounded-lg">
                      {colorPalette.map((col, idx) => (
                        <div 
                          key={idx} 
                          className="w-3.5 h-3.5 rounded-md border border-white/10" 
                          style={{ backgroundColor: col }} 
                          title={col}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {tags.map((tag, i) => (
              <Badge
                key={i}
                variant="outline"
                className="text-[10px] font-semibold hover:bg-primary/10 hover:border-primary/40 transition-colors cursor-pointer border-white/5 bg-white/3"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </div>

      <div className="border-t border-border/15 mt-2">
        {/* Stats row */}
        <div className="flex items-center justify-between px-4 py-1.5 text-[10px] text-muted-foreground">
          <span>{likes} likes</span>
          <button
            onClick={() => setIsCommentsOpen(!isCommentsOpen)}
            className="hover:text-foreground transition-colors"
          >
            {comments.length} {comments.length === 1 ? 'comment' : 'comments'}
          </button>
        </div>

        {/* Action buttons */}
        <CardFooter className="flex justify-between items-center py-1.5 px-1.5 border-t border-border/10 gap-0.5">
          <Button
            variant="ghost"
            size="sm"
            className={`flex items-center gap-1 h-8 px-2 transition-all hover:scale-105 ${
              liked
                ? 'text-red-500 hover:text-red-600 hover:bg-red-500/5'
                : 'text-muted-foreground hover:text-red-500 hover:bg-red-500/5'
            }`}
            onClick={onLike}
          >
            <Heart className={`h-3.5 w-3.5 transition-all ${liked ? 'fill-red-500' : 'fill-none'}`} />
            <span className="text-[10px] font-bold">{liked ? 'Liked' : 'Like'}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-1 h-8 px-2 text-muted-foreground hover:text-blue-500 hover:bg-blue-500/5 transition-all"
            onClick={() => setIsCommentsOpen(!isCommentsOpen)}
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span className="text-[10px] font-bold">Comment</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className={`flex items-center gap-1 h-8 px-2 transition-all ${
              bookmarked
                ? 'text-primary hover:text-primary/80 hover:bg-primary/5'
                : 'text-muted-foreground hover:text-primary hover:bg-primary/5'
            }`}
            onClick={onBookmark}
          >
            <Bookmark className={`h-3.5 w-3.5 transition-all ${bookmarked ? 'fill-primary' : 'fill-none'}`} />
            <span className="text-[10px] font-bold">{bookmarked ? 'Saved' : 'Save'}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-1 h-8 px-2 text-muted-foreground hover:text-green-500 hover:bg-green-500/5 transition-all"
            onClick={handleShare}
          >
            <Share2 className="h-3.5 w-3.5" />
            <span className="text-[10px] font-bold">Share</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-1 h-8 px-2 text-accent hover:text-accent-foreground hover:bg-accent/15 transition-all"
            onClick={() => setShowCollabDialog(!showCollabDialog)}
          >
            <Handshake className="h-3.5 w-3.5" />
            <span className="text-[10px] font-bold">Collab</span>
          </Button>
        </CardFooter>

        {/* Dynamic inline Collaboration pitch */}
        {showCollabDialog && (
          <div className="p-4 bg-muted/40 border-t border-border/10 animate-in slide-in-from-bottom-2 duration-200">
            <form onSubmit={handleSendPitch} className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase text-accent">Pitch Collaboration to {author.name}</span>
                <button type="button" onClick={() => setShowCollabDialog(false)} className="text-muted-foreground hover:text-foreground">
                  <X className="h-3 w-3" />
                </button>
              </div>
              <div className="flex gap-2">
                <Input
                  value={collabPitch}
                  onChange={(e) => setCollabPitch(e.target.value)}
                  placeholder={`Pitch your role (e.g. "I'd love to write score for your reel")...`}
                  className="h-8 text-xs bg-background border-white/10 rounded-xl"
                  required
                />
                <Button type="submit" size="sm" className="h-8 px-3 text-xs bg-primary text-white rounded-xl">
                  Send Pitch
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Interactive comments panel */}
        {isCommentsOpen && (
          <div className="p-4 space-y-3 bg-muted/20 max-h-72 overflow-y-auto animate-in slide-in-from-bottom-2 duration-200 border-t border-border/10">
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
                        <span className="text-[9px] text-muted-foreground uppercase font-semibold">{comment.role}</span>
                      </div>
                      <p className="text-foreground/85 leading-relaxed break-words">{comment.content}</p>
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
              <form onSubmit={submitComment} className="flex gap-2 items-center pt-2 border-t border-border/10">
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
                <Button type="submit" size="sm" className="h-8 px-3 text-xs bg-primary text-white rounded-full">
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
