import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowBigUp, ArrowBigDown, MessageCircle, Share2, Bookmark, Image as ImageIcon, BarChart3, Link2, Send, BadgeCheck, Flame, TrendingUp, Users, Award, Hash, MoreHorizontal, ShieldAlert, FileText, ChevronRight } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { channels, communityPosts as initialPosts } from '@/data';

export default function Community() {
  const { activeChannel, setActiveChannel, upvotePost, savePost, addPost, communityPosts } = useAppStore();
  const [newPost, setNewPost] = useState('');
  const [expandedPost, setExpandedPost] = useState<string | null>(null);

  const posts = communityPosts.length > 0 ? communityPosts : initialPosts;
  const filteredPosts = posts.filter((p) => p.channel === activeChannel);

  const activeChannelData = channels.find(c => c.id === activeChannel);

  const handlePost = () => {
    if (!newPost.trim()) return;
    addPost({
      id: `new-${Date.now()}`,
      author: { name: 'Executive Client', avatar: 'EX', username: '@private', isVerified: true, badge: 'Syndicate Member' },
      channel: activeChannel,
      content: newPost,
      upvotes: 0,
      comments: 0,
      timestamp: 'Just now',
      userUpvoted: false,
      userSaved: false,
      tags: ['Intel']
    });
    setNewPost('');
  };

  return (
    <div className="pt-24 px-4 pb-20 min-h-screen bg-[#faf9f6] dark:bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Area */}
        <div className="mb-12 border-b border-zinc-200 dark:border-zinc-800 pb-8 text-center relative">
          <div className="absolute left-1/2 -top-4 -translate-x-1/2 bg-[#faf9f6] dark:bg-[#0a0a0a] px-4 text-zinc-400">
            <ShieldAlert className="w-5 h-5" strokeWidth={1.5} />
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white tracking-tight uppercase mt-6">
            The Syndicate
          </h1>
          <p className="text-sm mt-4 max-w-xl mx-auto font-serif italic text-zinc-500">
            A highly secure, encrypted network for private clients to exchange admissions alpha, institutional intel, and capital strategies.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Sidebar - Channels */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="sticky top-28 space-y-6">
              
              <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-sm p-5">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-6 flex items-center gap-2">
                  <Flame className="w-3.5 h-3.5 text-amber-600" /> Active Sectors
                </h3>
                <div className="space-y-1">
                  {channels.map((ch) => (
                    <button key={ch.id} onClick={() => setActiveChannel(ch.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 text-left transition-colors group border-l-2 ${activeChannel === ch.id ? 'border-amber-600 bg-slate-50 dark:bg-zinc-900' : 'border-transparent hover:bg-zinc-50 dark:hover:bg-zinc-900'}`}>
                      <div className="flex items-center gap-3">
                        <span className={`text-xs font-serif font-bold tracking-widest uppercase ${activeChannel === ch.id ? 'text-slate-900 dark:text-white' : 'text-zinc-500 group-hover:text-slate-700 dark:group-hover:text-zinc-300'}`}>
                          {ch.name}
                        </span>
                      </div>
                      <span className={`text-[9px] font-mono ${activeChannel === ch.id ? 'text-amber-600' : 'text-zinc-400'}`}>
                        {(ch.memberCount / 1000).toFixed(1)}k
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Premium Promo Box */}
              <div className="border border-slate-900 dark:border-white bg-slate-900 dark:bg-white p-6 relative overflow-hidden">
                <div className="absolute -right-4 -bottom-4 opacity-5"><Award className="w-32 h-32 text-white dark:text-black" /></div>
                <h3 className="text-xs font-serif font-bold text-white dark:text-black mb-2 uppercase tracking-widest relative z-10">Join the Advisory</h3>
                <p className="text-[10px] font-serif italic text-slate-300 dark:text-slate-600 mb-6 relative z-10">Distribute your institutional knowledge to incoming clients and earn capital.</p>
                <button className="relative z-10 w-full py-3 border border-white/20 dark:border-black/20 text-white dark:text-black text-[9px] uppercase tracking-[0.2em] font-bold hover:bg-white/10 dark:hover:bg-black/5 transition-colors">
                  Submit Credentials
                </button>
              </div>

            </div>
          </div>

          {/* Main Feed */}
          <div className="flex-1 min-w-0">
            
            {/* Active Channel Header */}
            {activeChannelData && (
              <div className="flex items-center justify-between mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-4">
                <div>
                  <h2 className="text-lg font-serif font-bold text-slate-900 dark:text-white uppercase tracking-widest">{activeChannelData.name} Sector</h2>
                  <p className="text-[10px] font-serif italic text-zinc-500 mt-1">{activeChannelData.memberCount.toLocaleString()} operatives &middot; 342 active now</p>
                </div>
                <div className="px-3 py-1 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900 text-amber-700 dark:text-amber-500 text-[9px] uppercase tracking-widest font-bold">
                  Live Feed
                </div>
              </div>
            )}

            {/* Create Post Compose Area */}
            <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-6 mb-8 shadow-sm">
              <div className="flex gap-4">
                <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center text-xs font-serif font-bold text-white bg-slate-900 dark:bg-zinc-800 border border-slate-700">
                  EX
                </div>
                <div className="flex-1">
                  <textarea
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    placeholder={`Transmit intel to the ${activeChannelData?.name || 'network'} sector...`}
                    className="w-full bg-transparent text-sm font-serif outline-none resize-none min-h-[60px] text-slate-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600"
                  />
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-900">
                    <div className="flex gap-3">
                      {[
                        { icon: ImageIcon, label: 'Document' },
                        { icon: BarChart3, label: 'Metrics' },
                        { icon: Link2, label: 'Cipher' }
                      ].map((item, i) => (
                        <button key={i} className="flex items-center gap-1.5 text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                          <item.icon className="w-4 h-4" />
                          <span className="text-[10px] uppercase tracking-widest font-bold hidden sm:block">{item.label}</span>
                        </button>
                      ))}
                    </div>
                    <button onClick={handlePost} disabled={!newPost.trim()} className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-black text-[9px] uppercase tracking-[0.2em] font-bold transition-colors hover:bg-slate-800 dark:hover:bg-zinc-200 disabled:opacity-50">
                      Transmit <Send className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Posts Feed */}
            <AnimatePresence mode="popLayout">
              <motion.div key={activeChannel} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                {filteredPosts.map((post, i) => (
                  <motion.div key={post.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                    className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-sm relative group">
                    
                    {/* Post Content Area */}
                    <div className="p-6 md:p-8">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center gap-4">
                          <div className="relative">
                            <div className="w-12 h-12 flex items-center justify-center text-sm font-serif font-bold text-slate-900 dark:text-white border border-zinc-200 dark:border-zinc-700 bg-[#faf9f6] dark:bg-zinc-900">
                              {post.author.avatar}
                            </div>
                            {post.author.isVerified && (
                              <div className="absolute -bottom-2 -right-2 bg-white dark:bg-zinc-950 p-0.5">
                                <BadgeCheck className="w-4 h-4 text-amber-600" />
                              </div>
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-3 mb-1">
                              <span className="font-serif font-bold text-sm text-slate-900 dark:text-white">{post.author.name}</span>
                              {post.author.badge && (
                                <span className="px-2 py-0.5 border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-900/10 text-amber-700 dark:text-amber-500 text-[9px] font-bold uppercase tracking-widest">
                                  {post.author.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-[10px] font-mono text-zinc-500">{post.author.username} &middot; {post.timestamp}</p>
                          </div>
                        </div>
                        <button className="text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                          <MoreHorizontal className="w-5 h-5" />
                        </button>
                      </div>

                      {/* Tags */}
                      {(post.tags || post.hot) && (
                        <div className="flex flex-wrap items-center gap-2 mb-6">
                          {post.hot && (
                            <span className="flex items-center gap-1.5 px-2.5 py-1 border border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 text-[9px] font-bold uppercase tracking-widest">
                              <Flame className="w-3 h-3" /> High Priority Intel
                            </span>
                          )}
                          {post.tags?.map(tag => (
                            <span key={tag} className="px-2.5 py-1 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 text-[9px] font-bold uppercase tracking-widest">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Body */}
                      <div className="text-sm font-serif leading-loose text-slate-800 dark:text-zinc-300 whitespace-pre-line">
                        {expandedPost === post.id ? post.content : post.content.slice(0, 300)}
                        {post.content.length > 300 && expandedPost !== post.id && (
                          <span className="text-zinc-400">...</span>
                        )}
                        {post.content.length > 300 && (
                          <button onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)} className="ml-2 text-[10px] font-bold uppercase tracking-widest text-amber-600 hover:text-amber-700 underline underline-offset-4">
                            {expandedPost === post.id ? 'Collapse Intel' : 'Expand Intel'}
                          </button>
                        )}
                      </div>

                      {post.image && (
                        <div className="mt-6 border border-zinc-200 dark:border-zinc-800 p-2 bg-[#faf9f6] dark:bg-zinc-900">
                          <img src={post.image} alt="Classified attachment" className="w-full object-cover max-h-[400px] grayscale hover:grayscale-0 transition-all duration-700" />
                        </div>
                      )}
                    </div>

                    {/* Action Bar */}
                    <div className="px-6 py-4 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-900 bg-[#faf9f6] dark:bg-zinc-900/50">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950">
                          <button onClick={() => upvotePost(post.id)} className={`flex items-center gap-2 px-3 py-1.5 transition-colors ${post.userUpvoted ? 'text-amber-600 bg-amber-50 dark:bg-amber-900/10' : 'text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-900'}`}>
                            <ArrowBigUp className={`w-4 h-4 ${post.userUpvoted ? 'fill-current' : ''}`} />
                            <span className="text-xs font-mono font-bold">{post.upvotes}</span>
                          </button>
                          <div className="w-[1px] h-4 bg-zinc-200 dark:bg-zinc-700"></div>
                          <button className="px-3 py-1.5 text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
                            <ArrowBigDown className="w-4 h-4" />
                          </button>
                        </div>

                        <button className="flex items-center gap-2 px-3 py-1.5 text-zinc-500 hover:text-slate-900 dark:hover:text-white transition-colors">
                          <MessageCircle className="w-4 h-4" />
                          <span className="text-xs font-mono font-bold">{post.comments}</span>
                          <span className="text-[9px] uppercase tracking-widest hidden sm:inline ml-1">Replies</span>
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <button onClick={() => savePost(post.id)} className={`p-2 transition-colors ${post.userSaved ? 'text-amber-600' : 'text-zinc-400 hover:text-slate-900 dark:hover:text-white'}`}>
                          <Bookmark className={`w-4 h-4 ${post.userSaved ? 'fill-current' : ''}`} />
                        </button>
                        <button className="p-2 text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {filteredPosts.length === 0 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 px-4 border border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950">
                    <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-zinc-200 dark:border-zinc-800 bg-[#faf9f6] dark:bg-zinc-900">
                      <FileText className="w-6 h-6 text-zinc-400" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg font-serif font-bold mb-2 text-slate-900 dark:text-white">No Intel In This Sector</h3>
                    <p className="text-sm font-serif italic text-zinc-500 mb-8 max-w-sm mx-auto">Be the first to transmit classified information to the syndicate network.</p>
                    <button onClick={() => { document.querySelector('textarea')?.focus(); }} className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-black text-[10px] font-bold uppercase tracking-[0.2em] transition-colors hover:bg-slate-800 dark:hover:bg-zinc-200">
                      Transmit Intel
                    </button>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
