import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, Plus, X } from 'lucide-react';

export default function Community() {
  const [posts, setPosts] = useState([
    { id: 1, type: 'HELP', title: 'How to fine-tune FLUX.1 on custom dataset?', author: 'ai_student99', likes: 45, comments: 14, userReplies: [] },
    { id: 2, type: 'DISCUSSION', title: 'Zephyr 7B vs Mistral Instruct: My benchmarks', author: 'dev_dude', likes: 112, comments: 32, userReplies: [] },
    { id: 3, type: 'ANNOUNCEMENT', title: 'New Spaces integration tutorial dropped!', author: 'hf_team', likes: 89, comments: 8, userReplies: [] },
    { id: 4, type: 'HELP', title: 'Getting 401 Unauthorized with API. What am I doing wrong?', author: 'coding_newbie', likes: 5, comments: 3, userReplies: [] }
  ]);

  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [newTopic, setNewTopic] = useState({ title: '', type: 'HELP' });
  const [selectedPost, setSelectedPost] = useState(null);
  
  const [replyText, setReplyText] = useState('');

  const handleLike = (id, e) => {
    e.stopPropagation(); 
    setPosts(posts.map(post => 
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTopic.title.trim()) return;

    const newPost = {
      id: Date.now(),
      type: newTopic.type,
      title: newTopic.title,
      author: 'you_the_dev',
      likes: 0,
      comments: 0,
      userReplies: []
    };

    setPosts([newPost, ...posts]); 
    setNewTopic({ title: '', type: 'HELP' }); 
    setShowNewPostModal(false); 
  };

  const handleReply = () => {
    if (!replyText.trim()) return;

    const newReply = { author: 'you_the_dev', text: replyText };

    const updatedPosts = posts.map(post => {
      if (post.id === selectedPost.id) {
        return {
          ...post,
          comments: post.comments + 1,
          userReplies: [...post.userReplies, newReply]
        };
      }
      return post;
    });

    setPosts(updatedPosts);

    setSelectedPost({
      ...selectedPost,
      comments: selectedPost.comments + 1,
      userReplies: [...(selectedPost.userReplies || []), newReply]
    });

    setReplyText(''); 
  };

  const getTagStyle = (type) => {
    switch (type) {
      case 'HELP': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'DISCUSSION': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'ANNOUNCEMENT': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  return (
    <div className="min-h-[92vh] bg-[#0b0f19] text-gray-300 p-6 font-sans">
      <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <MessageSquare className="text-orange-500" size={32} />
            Community Discussions
          </h1>
          <button 
            onClick={() => setShowNewPostModal(true)}
            className="bg-white text-black font-extrabold px-6 py-3 rounded-xl hover:bg-gray-200 transition-all shadow-lg flex items-center gap-2"
          >
            <Plus size={18} /> New Topic
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <div 
              key={post.id} 
              onClick={() => setSelectedPost(post)}
              className="bg-[#111827] border border-gray-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-gray-500 cursor-pointer transition-all group hover:-translate-y-1 hover:shadow-xl"
            >
              <div>
                <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider border mb-3 inline-block ${getTagStyle(post.type)}`}>
                  {post.type}
                </span>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm font-medium text-gray-500">
                  Started by <span className="text-gray-400">{post.author}</span>
                </p>
              </div>

              <div className="flex items-center gap-4 bg-[#0b0f19] px-4 py-2 rounded-xl border border-gray-800 flex-shrink-0">
                <button 
                  onClick={(e) => handleLike(post.id, e)}
                  className="flex items-center gap-2 text-gray-400 hover:text-green-400 font-bold transition-colors"
                >
                  <ThumbsUp size={16} /> {post.likes}
                </button>
                <div className="w-px h-6 bg-gray-800"></div>
                <div className="flex items-center gap-2 text-gray-400 font-bold group-hover:text-blue-400 transition-colors">
                  <MessageSquare size={16} /> {post.comments}
                </div>
              </div>

            </div>
          ))}
        </div>

        {showNewPostModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-[#111827] border border-gray-800 rounded-3xl w-full max-w-lg p-8 shadow-2xl relative">
              <button onClick={() => setShowNewPostModal(false)} className="absolute top-6 right-6 text-gray-500 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-full p-2 transition-all">
                <X size={20} />
              </button>
              
              <h2 className="text-2xl font-extrabold text-white mb-6">Create New Topic</h2>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label className="block text-sm font-bold text-gray-400 mb-2">Topic Category</label>
                  <select value={newTopic.type} onChange={(e) => setNewTopic({...newTopic, type: e.target.value})} className="w-full bg-[#0b0f19] border border-gray-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-blue-500 font-medium">
                    <option value="HELP">Help & Support</option>
                    <option value="DISCUSSION">Discussion</option>
                    <option value="ANNOUNCEMENT">Announcement</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-400 mb-2">Discussion Title</label>
                  <input type="text" required placeholder="What's on your mind?" value={newTopic.title} onChange={(e) => setNewTopic({...newTopic, title: e.target.value})} className="w-full bg-[#0b0f19] border border-gray-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-blue-500 font-medium"/>
                </div>

                <button type="submit" className="w-full bg-blue-600 text-white font-extrabold py-4 rounded-xl hover:bg-blue-500 transition-colors mt-2 shadow-lg">Post to Community</button>
              </form>
            </div>
          </div>
        )}

        {/* View Discussion Modal */}
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-[#111827] border border-gray-800 rounded-3xl w-full max-w-3xl p-8 shadow-2xl relative flex flex-col max-h-[85vh]">
              <button onClick={() => setSelectedPost(null)} className="absolute top-6 right-6 text-gray-500 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-full p-2 transition-all">
                <X size={20} />
              </button>
              
              {/* Post Header */}
              <div className="mb-6 border-b border-gray-800 pb-6 pr-8">
                <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider border mb-3 inline-block ${getTagStyle(selectedPost.type)}`}>
                  {selectedPost.type}
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-2">{selectedPost.title}</h2>
                <p className="text-gray-400 font-medium">Posted by <span className="text-white">{selectedPost.author}</span> • Just now</p>
              </div>

              {/* Comments Area */}
              <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                <div className="bg-[#0b0f19] p-6 rounded-2xl border border-gray-800 mb-8">
                  <p className="text-gray-300 leading-relaxed">
                    Hey everyone, I'm working on a project and wanted to get your thoughts on this topic: <strong>{selectedPost.title}</strong>. 
                    Has anyone dealt with this before? Any resources or code snippets would be hugely appreciated!
                  </p>
                </div>

                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <MessageSquare size={18} className="text-blue-500" /> {selectedPost.comments} Replies
                </h3>

                <div className="flex flex-col gap-4">
                  {/* Fake Default Comments */}
                  <div className="bg-[#0b0f19]/50 p-5 rounded-xl border border-gray-800">
                    <p className="text-sm font-bold text-gray-400 mb-2">hf_expert_22</p>
                    <p className="text-gray-300 text-sm">Great question! You should check out the official Hugging Face documentation. They just updated the guide for this exact scenario.</p>
                  </div>
                  
                  {selectedPost.comments > 1 && selectedPost.author !== 'you_the_dev' && (
                    <div className="bg-[#0b0f19]/50 p-5 rounded-xl border border-gray-800">
                      <p className="text-sm font-bold text-gray-400 mb-2">neural_ninja</p>
                      <p className="text-gray-300 text-sm">I ran into this last week. Make sure you check your API token permissions, that usually fixes it!</p>
                    </div>
                  )}

                  {selectedPost.userReplies && selectedPost.userReplies.map((reply, idx) => (
                    <div key={idx} className="bg-blue-900/10 p-5 rounded-xl border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                      <p className="text-sm font-bold text-blue-400 mb-2">{reply.author} <span className="text-gray-500 text-xs font-normal"> • Just now</span></p>
                      <p className="text-gray-200 text-sm">{reply.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reply Input Box */}
              <div className="mt-6 pt-6 border-t border-gray-800 flex gap-3">
                <input 
                  type="text" 
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleReply()}
                  placeholder="Type your reply..." 
                  className="flex-1 bg-[#0b0f19] border border-gray-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-blue-500" 
                />
                <button 
                  onClick={handleReply}
                  className="bg-blue-600 text-white font-extrabold px-6 py-3 rounded-xl hover:bg-blue-500 transition-colors"
                >
                  Reply
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}