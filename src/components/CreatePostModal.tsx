import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { X, Sparkles, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

interface CreatePostModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (post: {
    title: string;
    author: { name: string; role: string; avatar?: string };
    content: string;
    tags: string[];
    category: 'acting' | 'story' | 'design' | 'cinematography';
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
  }) => void;
}

const CreatePostModal: React.FC<CreatePostModalProps> = ({ open, onClose, onAdd }) => {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<'acting' | 'story' | 'design' | 'cinematography'>('acting');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);

  // Category specific inputs
  const [emotion, setEmotion] = useState('');
  const [genre, setGenre] = useState('');
  const [synopsis, setSynopsis] = useState('');
  const [scriptPreview, setScriptPreview] = useState('');
  const [doCopyright, setDoCopyright] = useState(false);
  const [designType, setDesignType] = useState('3D Set Design');
  const [designImage, setDesignImage] = useState('');
  const [cameraDetails, setCameraDetails] = useState('');
  const [videoUrl, setVideoUrl] = useState('');

  const addTag = () => {
    const trimmed = tagInput.trim();
    if (trimmed && !tags.includes(trimmed)) {
      setTags(prev => [...prev, trimmed]);
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
    setTags(prev => prev.filter(t => t !== tag));
  };

  const handleSubmit = () => {
    if (!title.trim() || !content.trim() || !user) return;

    let copyrightId: string | undefined = undefined;
    if (category === 'story') {
      if (doCopyright) {
        if (!user.isPro) {
          toast.error("Only YT Pro subscribers can register copyright for screenplays!");
          return;
        }
        copyrightId = `TX-${Math.floor(Math.random() * 9) + 1}-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 900) + 100}`;
      }
    }

    // Default media placeholders if none provided
    let finalDesignImg = designImage.trim();
    if (category === 'design' && !finalDesignImg) {
      finalDesignImg = "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80";
    }

    let finalVideoUrl = videoUrl.trim();
    if (category === 'cinematography' && !finalVideoUrl) {
      finalVideoUrl = "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80";
    }

    onAdd({
      title: title.trim(),
      author: { name: user.name, role: user.role, avatar: user.avatar },
      content: content.trim(),
      tags: [...tags, category],
      category,
      emotion: category === 'acting' ? emotion : undefined,
      genre: category === 'story' ? genre : undefined,
      synopsis: category === 'story' ? synopsis : undefined,
      scriptPreview: category === 'story' ? scriptPreview : undefined,
      copyrightId,
      designType: category === 'design' ? designType : undefined,
      designImage: category === 'design' ? finalDesignImg : undefined,
      cameraDetails: category === 'cinematography' ? cameraDetails : undefined,
      videoUrl: category === 'cinematography' ? finalVideoUrl : undefined,
      colorPalette: category === 'cinematography' ? ['#0B132B', '#1C2541', '#3A506B', '#5BC0BE'] : undefined,
    });

    // Reset inputs
    setTitle('');
    setContent('');
    setTags([]);
    setEmotion('');
    setGenre('');
    setSynopsis('');
    setScriptPreview('');
    setDoCopyright(false);
    setDesignType('3D Set Design');
    setDesignImage('');
    setCameraDetails('');
    setVideoUrl('');
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={v => { if (!v) onClose(); }}>
      <DialogContent className="sm:max-w-lg border border-white/10 bg-card/95 backdrop-blur-2xl rounded-3xl overflow-y-auto max-h-[85vh]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" /> Create Cinematic Post
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            Share your scripts, acting reels, concept designs, or cinematography frames with the community.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* Category Select */}
          <div className="grid gap-1.5">
            <label className="text-[10px] uppercase font-bold text-muted-foreground">Portfolio Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="w-full bg-background/50 border border-white/10 rounded-xl px-3 py-2 text-xs text-foreground focus:ring-1 focus:ring-primary focus:outline-none"
            >
              <option value="acting">Acting Showcase</option>
              <option value="story">Story / Screenplay</option>
              <option value="design">Production Design</option>
              <option value="cinematography">Cinematography</option>
            </select>
          </div>

          <div className="grid gap-1.5">
            <label className="text-[10px] uppercase font-bold text-muted-foreground">Post Title</label>
            <Input placeholder="Enter title..." value={title} onChange={e => setTitle(e.target.value)} className="bg-background/50 border-white/10 rounded-xl text-xs" />
          </div>

          <div className="grid gap-1.5">
            <label className="text-[10px] uppercase font-bold text-muted-foreground">Description / Content</label>
            <Textarea placeholder="Describe your project, context, or shoot..." rows={3} value={content} onChange={e => setContent(e.target.value)} className="bg-background/50 border-white/10 rounded-xl text-xs" />
          </div>

          {/* Category Specific Sub-panels */}
          {category === 'acting' && (
            <div className="space-y-3 p-3 bg-white/3 border border-white/5 rounded-2xl">
              <h4 className="text-[10px] uppercase font-bold text-primary">Acting Details</h4>
              <div className="grid gap-1.5">
                <label className="text-[9px] uppercase font-bold text-muted-foreground">Emotion Portrayed</label>
                <Input placeholder="e.g. Intense rage, transitioning to quiet desolation..." value={emotion} onChange={e => setEmotion(e.target.value)} className="bg-background/50 border-white/10 rounded-xl text-xs" />
              </div>
            </div>
          )}

          {category === 'story' && (
            <div className="space-y-3 p-3 bg-white/3 border border-white/5 rounded-2xl">
              <h4 className="text-[10px] uppercase font-bold text-primary">Screenplay Metadata</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="grid gap-1">
                  <label className="text-[9px] uppercase font-bold text-muted-foreground">Genre</label>
                  <Input placeholder="e.g. Neo-Noir, Sci-Fi Thriller" value={genre} onChange={e => setGenre(e.target.value)} className="bg-background/50 border-white/10 rounded-xl text-xs" />
                </div>
                <div className="grid gap-1">
                  <label className="text-[9px] uppercase font-bold text-muted-foreground">Copyright Claim</label>
                  <div className="flex items-center gap-2 mt-1">
                    <input 
                      type="checkbox" 
                      id="copyrightCheck" 
                      checked={doCopyright} 
                      onChange={(e) => setDoCopyright(e.target.checked)} 
                      disabled={!user?.isPro}
                      className="rounded bg-background/50 border-white/10 focus:ring-primary h-4 w-4"
                    />
                    <label htmlFor="copyrightCheck" className="text-xs font-semibold flex items-center gap-1 cursor-pointer">
                      <ShieldCheck className="h-4 w-4 text-accent" /> Register Copyright
                    </label>
                  </div>
                </div>
              </div>

              {!user?.isPro && (
                <p className="text-[10px] text-amber-500 font-semibold italic">
                  ⚠️ Copyright registration requires a YT Pro subscription. Upgrading unlocks script tracking & safe options.
                </p>
              )}

              <div className="grid gap-1.5">
                <label className="text-[9px] uppercase font-bold text-muted-foreground">Logline / Synopsis</label>
                <Input placeholder="Enter one-sentence logline..." value={synopsis} onChange={e => setSynopsis(e.target.value)} className="bg-background/50 border-white/10 rounded-xl text-xs" />
              </div>

              <div className="grid gap-1.5">
                <label className="text-[9px] uppercase font-bold text-muted-foreground">Script Preview Snippet (Markdown/Text)</label>
                <Textarea placeholder="INT. COFFEE SHOP - DAY..." rows={4} value={scriptPreview} onChange={e => setScriptPreview(e.target.value)} className="bg-background/50 border-white/10 rounded-xl text-xs font-mono" />
              </div>
            </div>
          )}

          {category === 'design' && (
            <div className="space-y-3 p-3 bg-white/3 border border-white/5 rounded-2xl">
              <h4 className="text-[10px] uppercase font-bold text-primary">Production Design Details</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="grid gap-1">
                  <label className="text-[9px] uppercase font-bold text-muted-foreground">Design Focus</label>
                  <select
                    value={designType}
                    onChange={(e) => setDesignType(e.target.value)}
                    className="bg-background/50 border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-foreground"
                  >
                    <option value="3D Set Design">3D Set Design</option>
                    <option value="Concept Art">Concept Art</option>
                    <option value="Costume Sketch">Costume Sketch</option>
                    <option value="Environment Design">Environment Design</option>
                    <option value="Props Design">Props Design</option>
                  </select>
                </div>
                <div className="grid gap-1">
                  <label className="text-[9px] uppercase font-bold text-muted-foreground">Concept Image URL (Optional)</label>
                  <Input placeholder="https://..." value={designImage} onChange={e => setDesignImage(e.target.value)} className="bg-background/50 border-white/10 rounded-xl text-xs" />
                </div>
              </div>
            </div>
          )}

          {category === 'cinematography' && (
            <div className="space-y-3 p-3 bg-white/3 border border-white/5 rounded-2xl">
              <h4 className="text-[10px] uppercase font-bold text-primary">Cinematography Specs</h4>
              <div className="grid gap-1.5">
                <label className="text-[9px] uppercase font-bold text-muted-foreground">Camera / Lens Specs</label>
                <Input placeholder="e.g. RED Komodo 6K | Anamorphic 50mm | T1.8" value={cameraDetails} onChange={e => setCameraDetails(e.target.value)} className="bg-background/50 border-white/10 rounded-xl text-xs" />
              </div>
              <div className="grid gap-1.5">
                <label className="text-[9px] uppercase font-bold text-muted-foreground">Video/Frame URL (Optional)</label>
                <Input placeholder="https://..." value={videoUrl} onChange={e => setVideoUrl(e.target.value)} className="bg-background/50 border-white/10 rounded-xl text-xs" />
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="grid gap-1.5">
            <label className="text-[10px] uppercase font-bold text-muted-foreground">Add Hashtags</label>
            <div className="flex items-center gap-2">
              <Input placeholder="Press Enter or click Add..." value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }} className="bg-background/50 border-white/10 rounded-xl text-xs flex-1" />
              <Button type="button" variant="secondary" size="sm" onClick={addTag} className="rounded-xl">Add</Button>
            </div>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1 pt-1">
                {tags.map(tag => (
                  <Badge key={tag} variant="outline" className="flex items-center gap-1 text-[10px] bg-white/5 border-white/10 rounded-lg">
                    #{tag}
                    <button type="button" onClick={() => removeTag(tag)} className="hover:text-destructive">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="ghost" onClick={onClose} className="rounded-xl text-xs">Cancel</Button>
          <Button onClick={handleSubmit} disabled={!title.trim() || !content.trim()} className="bg-primary text-white hover:opacity-90 rounded-xl text-xs">Publish Post</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreatePostModal;
