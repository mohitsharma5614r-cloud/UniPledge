import { Link } from 'react-router-dom';
import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowBigUp, ArrowBigDown, MessageCircle, Share2, Bookmark, Image as ImageIcon, BarChart3, Link2, Send, BadgeCheck, Flame, MoreHorizontal, MessagesSquare, ArrowUpRight } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { channels, communityPosts as initialPosts } from '@/data';
import PageIntro from '@/components/PageIntro';

const iconButton = 'grid h-10 w-10 place-items-center rounded-full text-[var(--up-graphite)] transition-colors hover:bg-[var(--up-blue-soft)] hover:text-[var(--up-blue)]';

export default function Community() {
  const { activeChannel, setActiveChannel, upvotePost, savePost, addPost, communityPosts } = useAppStore();
  const [newPost, setNewPost] = useState('');
  const [expandedPost, setExpandedPost] = useState<string | null>(null);
  const composer = useRef<HTMLTextAreaElement>(null);

  const posts = communityPosts.length > 0 ? communityPosts : initialPosts;
  const filteredPosts = posts.filter((p) => p.channel === activeChannel);
  const activeChannelData = channels.find((c) => c.id === activeChannel);

  const handlePost = () => {
    if (!newPost.trim()) return;
    addPost({
      id: `new-${Date.now()}`,
      author: { name: 'You', avatar: 'YO', username: '@you' },
      channel: activeChannel,
      content: newPost,
      upvotes: 0,
      comments: 0,
      timestamp: 'Just now',
      userUpvoted: false,
      userSaved: false,
    });
    setNewPost('');
  };

  return (
    <div className="up-shell up-interior min-h-screen">
      <PageIntro pulse={communityPosts.length} scene="bubbles" label="Student community" title="Find your people." description="Ask questions and share what you’re learning with other students planning a move abroad." tone="navy" />

      <div className="grid items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8">
        <aside className="min-w-0 space-y-5 lg:sticky lg:top-28">
          <nav aria-label="Discussion channels" className="lg:rounded-[22px] lg:border lg:border-[var(--up-rule)] lg:p-3">
            <h2 className="up-title hidden px-3 pb-2 pt-2 !text-base lg:block">Channels</h2>
            <div className="scrollbar-hide flex gap-2 overflow-x-auto lg:flex-col lg:gap-0.5">
              {channels.map((channel) => {
                const isActive = activeChannel === channel.id;
                return (
                  <button
                    type="button"
                    key={channel.id}
                    aria-pressed={isActive}
                    onClick={() => setActiveChannel(channel.id)}
                    className={`flex min-h-[42px] shrink-0 items-center justify-between gap-3 whitespace-nowrap rounded-full border px-4 text-left text-sm font-semibold transition-colors lg:rounded-xl lg:border-0 lg:px-3 ${isActive ? 'border-[var(--up-blue)] bg-[var(--up-blue)] text-white' : 'border-[var(--up-rule)] text-[var(--up-graphite)] hover:bg-[var(--up-blue-soft)] hover:text-[var(--up-ink)]'}`}
                  >
                    {channel.name}
                    <span className={`hidden text-xs font-medium lg:inline ${isActive ? 'text-white' : 'text-[var(--text-tertiary)]'}`}>{(channel.memberCount / 1000).toFixed(1)}k</span>
                  </button>
                );
              })}
            </div>
          </nav>

          <div className="hidden rounded-[22px] bg-[var(--up-ink)] p-6 text-white lg:block">
            <h2 className="text-xl font-bold">Become a mentor</h2>
            <p className="mb-5 mt-2 text-sm leading-relaxed text-[#d5e1ff]">Share your experience with students preparing to study abroad.</p>
            <Link to="/mentors" className="up-button up-light w-full">Student mentors <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </aside>

        <div className="min-w-0">
          {activeChannelData && (
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="up-section-title">{activeChannelData.name}</h2>
              <p className="text-sm text-[var(--up-graphite)]">{activeChannelData.memberCount.toLocaleString()} members</p>
            </div>
          )}

          <div className="up-panel mb-5 p-4 transition-colors focus-within:border-[var(--up-blue)] sm:p-5">
            <textarea
              ref={composer}
              value={newPost}
              onChange={(event) => setNewPost(event.target.value)}
              aria-label="Write a post"
              placeholder={`Ask a question or share an update in ${activeChannelData?.name || 'the community'}`}
              className="min-h-[72px] w-full resize-none bg-transparent text-base leading-relaxed text-[var(--up-ink)] outline-none placeholder:text-[var(--text-tertiary)]"
            />
            <div className="mt-3 flex items-center justify-between gap-3 border-t border-[var(--up-rule)] pt-3">
              <div className="flex gap-1">
                {[
                  { icon: ImageIcon, label: 'Add image' },
                  { icon: BarChart3, label: 'Add poll' },
                  { icon: Link2, label: 'Add link' },
                ].map((action) => (
                  <button type="button" key={action.label} aria-label={action.label} title={action.label} className={iconButton}>
                    <action.icon size={19} aria-hidden="true" />
                  </button>
                ))}
              </div>
              <button type="button" onClick={handlePost} disabled={!newPost.trim()} className="up-button up-button-blue">
                Post <Send size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="popLayout">
            <motion.div key={activeChannel} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
              {filteredPosts.map((post, i) => {
                const isLong = post.content.length > 300;
                const isExpanded = expandedPost === post.id;
                return (
                  <motion.article key={post.id} layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="up-panel up-community-post p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--up-periwinkle)] text-sm font-bold text-[var(--up-ink)]">{post.author.avatar}</span>
                        <div className="min-w-0">
                          <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-base font-semibold text-[var(--up-ink)]">
                            {post.author.name}
                            {post.author.isVerified && <BadgeCheck size={18} className="fill-[var(--up-blue)] text-white" aria-label="Verified" />}
                            {post.author.badge && <span className="up-badge up-badge-blue ml-1">{post.author.badge}</span>}
                          </p>
                          <p className="text-sm text-[var(--text-tertiary)]">{post.author.username} · {post.timestamp}</p>
                        </div>
                      </div>
                      <button type="button" aria-label="More options" className={iconButton}><MoreHorizontal size={20} aria-hidden="true" /></button>
                    </div>

                    <div className="mt-4 max-w-[68ch] whitespace-pre-line text-base leading-relaxed text-[#1c2a56]">
                      {isLong && !isExpanded ? `${post.content.slice(0, 300)}…` : post.content}
                      {isLong && (
                        <button type="button" onClick={() => setExpandedPost(isExpanded ? null : post.id)} className="ml-2 text-sm font-semibold text-[var(--up-blue)] underline underline-offset-4">
                          {isExpanded ? 'Show less' : 'Read more'}
                        </button>
                      )}
                    </div>

                    {post.image && <img src={post.image} alt="" className="mt-5 max-h-[400px] w-full rounded-2xl object-cover" />}

                    {(post.tags || post.hot) && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {post.hot && <span className="up-badge up-badge-warn"><Flame size={14} aria-hidden="true" /> Popular</span>}
                        {post.tags?.map((tag) => <span key={tag} className="up-badge">{tag}</span>)}
                      </div>
                    )}

                    <div className="mt-5 flex items-center justify-between border-t border-[var(--up-rule)] pt-3">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center rounded-full bg-[#edf3ff]">
                          <button type="button" aria-label="Upvote" aria-pressed={post.userUpvoted} onClick={() => upvotePost(post.id)} className={`flex min-h-[40px] items-center gap-1.5 rounded-full pl-3 pr-3 text-sm font-semibold transition-colors ${post.userUpvoted ? 'bg-[var(--up-blue)] text-white' : 'text-[var(--up-ink)] hover:bg-[var(--up-periwinkle)]'}`}>
                            <ArrowBigUp size={19} className={post.userUpvoted ? 'fill-current' : ''} aria-hidden="true" /> {post.upvotes}
                          </button>
                          <button type="button" aria-label="Downvote" className={iconButton}><ArrowBigDown size={19} aria-hidden="true" /></button>
                        </div>
                        <button type="button" className="flex min-h-[40px] items-center gap-2 rounded-full px-3 text-sm font-semibold text-[var(--up-graphite)] transition-colors hover:bg-[var(--up-blue-soft)] hover:text-[var(--up-blue)]">
                          <MessageCircle size={18} aria-hidden="true" /> {post.comments}<span className="hidden sm:inline">replies</span>
                        </button>
                      </div>
                      <div className="flex">
                        <button type="button" aria-label="Save post" aria-pressed={post.userSaved} onClick={() => savePost(post.id)} className={`${iconButton} ${post.userSaved ? '!text-[var(--up-blue)]' : ''}`}>
                          <Bookmark size={18} className={post.userSaved ? 'fill-current' : ''} aria-hidden="true" />
                        </button>
                        <button type="button" aria-label="Share post" className={iconButton}><Share2 size={18} aria-hidden="true" /></button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}

              {filteredPosts.length === 0 && (
                <div className="up-panel px-5 py-14 text-center">
                  <span className="up-icon-tile mx-auto mb-4"><MessagesSquare size={21} aria-hidden="true" /></span>
                  <h3 className="up-section-title">No posts yet</h3>
                  <p className="mx-auto mb-6 mt-2 max-w-sm text-sm text-[var(--up-graphite)]">Start the conversation in this channel.</p>
                  <button type="button" onClick={() => composer.current?.focus()} className="up-button up-button-blue">Write the first post</button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
