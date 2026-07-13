import React from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { MessageSquare, Search } from 'lucide-react';

export interface MessageListProps {
  conversations: any[];
  activeId: number;
  selectConversation: (id: number) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const MessageList: React.FC<MessageListProps> = ({
  conversations,
  activeId,
  selectConversation,
  searchQuery,
  setSearchQuery,
}) => {
  const filtered = conversations.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="md:col-span-1 border-r border-border/30 flex flex-col bg-card/65 backdrop-blur-md">
      {/* Search chats */}
      <div className="p-4 border-b border-border/20 space-y-3">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
          <MessageSquare className="h-4.5 w-4.5 text-primary" /> Direct Messages
        </h2>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
          <input
            placeholder="Search crew or messages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-background/50 border border-white/10 rounded-xl pl-9 pr-4 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
          />
        </div>
      </div>

      {/* Conversation list */}
      <div className="flex-1 overflow-y-auto divide-y divide-border/10">
        {filtered.length > 0 ? (
          filtered.map((c) => {
            const isActive = c.id === activeId;
            return (
              <div
                key={c.id}
                onClick={() => selectConversation(c.id)}
                className={`flex gap-3 items-center p-3.5 cursor-pointer transition-colors ${
                  isActive ? 'bg-primary/10 border-l-4 border-primary' : 'hover:bg-muted/15'
                }`}
              >
                <div className="relative shrink-0">
                  <Avatar className="h-10 w-10 border border-border/35">
                    <AvatarImage src={c.avatar} alt={c.name} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {c.name.substring(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  {c.online && (
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-card rounded-full" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-0.5">
                    <h4 className="text-xs font-bold truncate text-foreground">{c.name}</h4>
                    <span className="text-[9px] text-muted-foreground">{c.time}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground truncate uppercase font-semibold">
                    {c.role}
                  </p>
                  <p className="text-[11px] text-foreground/80 truncate mt-0.5">
                    {c.lastMessage}
                  </p>
                </div>
                {c.unreadCount > 0 && (
                  <span className="bg-accent text-background font-extrabold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center shrink-0">
                    {c.unreadCount}
                  </span>
                )}
              </div>
            );
          })
        ) : (
          <div className="text-center text-xs text-muted-foreground py-8">No chats matching search.</div>
        )}
      </div>
    </div>
  );
};

export default MessageList;
