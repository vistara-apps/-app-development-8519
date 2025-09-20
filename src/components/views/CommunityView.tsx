import React, { useState } from 'react';
import { MessageSquare, Plus, Users, Calendar, Pin, Heart, MessageCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input, Textarea } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { useClub } from '../../context/ClubContext';

export function CommunityView() {
  const { posts, addPost, deletePost, members } = useClub();
  const [isCreatePostModalOpen, setIsCreatePostModalOpen] = useState(false);
  const [filterType, setFilterType] = useState('all');

  const filteredPosts = posts.filter(post => 
    filterType === 'all' || post.type === filterType
  );

  const handleCreatePost = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newPost = {
      club_id: '1',
      member_id: '1', // Current user
      title: formData.get('title') as string,
      content: formData.get('content') as string,
      type: formData.get('type') as 'announcement' | 'discussion',
      author_name: 'Current User', // In real app, get from auth
    };

    addPost(newPost);
    setIsCreatePostModalOpen(false);
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Community</h1>
          <p className="text-text-secondary">Connect and communicate with your club members</p>
        </div>
        <Button onClick={() => setIsCreatePostModalOpen(true)} className="flex items-center gap-2">
          <Plus size={20} />
          New Post
        </Button>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card>
          <CardContent className="text-center py-6">
            <Users className="mx-auto h-8 w-8 text-primary mb-2" />
            <div className="text-2xl font-bold text-text-primary">{members.length}</div>
            <div className="text-sm text-text-secondary">Active Members</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="text-center py-6">
            <MessageSquare className="mx-auto h-8 w-8 text-accent mb-2" />
            <div className="text-2xl font-bold text-text-primary">{posts.length}</div>
            <div className="text-sm text-text-secondary">Total Posts</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="text-center py-6">
            <Calendar className="mx-auto h-8 w-8 text-green-600 mb-2" />
            <div className="text-2xl font-bold text-text-primary">12</div>
            <div className="text-sm text-text-secondary">This Month</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={filterType === 'all' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setFilterType('all')}
            >
              All Posts
            </Button>
            <Button
              variant={filterType === 'announcement' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setFilterType('announcement')}
            >
              Announcements
            </Button>
            <Button
              variant={filterType === 'discussion' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setFilterType('discussion')}
            >
              Discussions
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Posts Feed */}
      <div className="space-y-4">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <Card key={post.post_id} className="hover:shadow-lg transition-shadow">
              <CardContent>
                <div className="space-y-4">
                  {/* Post Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">
                          {post.author_name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-text-primary">{post.author_name}</h3>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            post.type === 'announcement' 
                              ? 'bg-accent text-white' 
                              : 'bg-blue-100 text-blue-700'
                          }`}>
                            {post.type === 'announcement' ? (
                              <>
                                <Pin size={10} className="inline mr-1" />
                                Announcement
                              </>
                            ) : (
                              'Discussion'
                            )}
                          </span>
                        </div>
                        <p className="text-sm text-text-secondary">
                          {formatTimeAgo(post.created_at)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Post Content */}
                  <div className="space-y-2">
                    <h4 className="text-lg font-semibold text-text-primary">{post.title}</h4>
                    <p className="text-text-secondary leading-relaxed">{post.content}</p>
                  </div>

                  {/* Post Actions */}
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center space-x-4">
                      <button className="flex items-center gap-2 text-text-secondary hover:text-red-500 transition-colors">
                        <Heart size={18} />
                        <span className="text-sm">Like</span>
                      </button>
                      <button className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors">
                        <MessageCircle size={18} />
                        <span className="text-sm">Comment</span>
                      </button>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-text-secondary">0 likes • 0 comments</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="text-center py-12">
              <MessageSquare className="mx-auto h-12 w-12 text-text-secondary mb-4" />
              <p className="text-text-secondary">No posts yet</p>
              <Button onClick={() => setIsCreatePostModalOpen(true)} className="mt-4">
                Create Your First Post
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Create Post Modal */}
      <Modal
        isOpen={isCreatePostModalOpen}
        onClose={() => setIsCreatePostModalOpen(false)}
        title="Create New Post"
        maxWidth="lg"
      >
        <form onSubmit={handleCreatePost} className="space-y-4">
          <Input
            name="title"
            label="Post Title"
            required
            placeholder="Enter post title"
          />
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Post Type
            </label>
            <select
              name="type"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="discussion">Discussion</option>
              <option value="announcement">Announcement</option>
            </select>
          </div>
          
          <Textarea
            name="content"
            label="Content"
            required
            placeholder="What would you like to share with the community?"
            className="min-h-[120px]"
          />
          
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsCreatePostModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              Create Post
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}