import React, { useState } from 'react'
import { 
  ChatBubbleLeftRightIcon,
  PlusIcon,
  MegaphoneIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline'
import Card, { CardContent, CardHeader } from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Modal from '../components/ui/Modal'
import { useClub } from '../context/ClubContext'
import { format, formatDistanceToNow } from 'date-fns'

const Communication = () => {
  const { posts, addPost, members } = useClub()
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [selectedType, setSelectedType] = useState('all')
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'discussion'
  })

  const filteredPosts = selectedType === 'all' 
    ? posts 
    : posts.filter(post => post.type === selectedType)

  const handleCreatePost = (e) => {
    e.preventDefault()
    const currentUser = members[0] // For demo purposes, use first member
    addPost({
      ...formData,
      member_id: currentUser?.member_id || '1',
      author_name: currentUser ? `${currentUser.first_name} ${currentUser.last_name}` : 'Club Admin'
    })
    setFormData({
      title: '',
      content: '',
      type: 'discussion'
    })
    setIsCreateModalOpen(false)
  }

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      type: 'discussion'
    })
  }

  const PostCard = ({ post }) => (
    <Card className="animate-fade-in hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
              {post.type === 'announcement' ? (
                <MegaphoneIcon className="w-5 h-5 text-primary" />
              ) : (
                <ChatBubbleLeftRightIcon className="w-5 h-5 text-accent" />
              )}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-2">
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                post.type === 'announcement' 
                  ? 'bg-primary/10 text-primary' 
                  : 'bg-accent/10 text-accent'
              }`}>
                {post.type}
              </span>
              <span className="text-sm text-text-secondary">by {post.author_name}</span>
              <span className="text-sm text-text-secondary">•</span>
              <span className="text-sm text-text-secondary">
                {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">{post.title}</h3>
            <p className="text-text-secondary">{post.content}</p>
            <div className="mt-4 flex items-center space-x-4 text-sm">
              <button className="text-text-secondary hover:text-accent transition-colors">
                Reply
              </button>
              <button className="text-text-secondary hover:text-accent transition-colors">
                Like
              </button>
              <button className="text-text-secondary hover:text-accent transition-colors">
                Share
              </button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-headline text-text-primary mb-2">Communication</h1>
          <p className="text-text-secondary">Stay connected with your club members through posts and discussions.</p>
        </div>
        <Button 
          variant="primary" 
          onClick={() => {
            resetForm()
            setIsCreateModalOpen(true)
          }}
          className="mt-4 sm:mt-0"
        >
          <PlusIcon className="w-4 h-4 mr-2" />
          New Post
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-text-primary">{posts.length}</div>
            <div className="text-sm text-text-secondary">Total Posts</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-text-primary">
              {posts.filter(p => p.type === 'announcement').length}
            </div>
            <div className="text-sm text-text-secondary">Announcements</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-text-primary">
              {posts.filter(p => p.type === 'discussion').length}
            </div>
            <div className="text-sm text-text-secondary">Discussions</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedType === 'all' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setSelectedType('all')}
            >
              All Posts
            </Button>
            <Button
              variant={selectedType === 'announcement' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setSelectedType('announcement')}
            >
              <MegaphoneIcon className="w-4 h-4 mr-1" />
              Announcements
            </Button>
            <Button
              variant={selectedType === 'discussion' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setSelectedType('discussion')}
            >
              <ChatBubbleLeftRightIcon className="w-4 h-4 mr-1" />
              Discussions
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Posts Feed */}
      <div className="space-y-6">
        {filteredPosts.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <ChatBubbleLeftRightIcon className="w-12 h-12 text-text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-primary mb-2">
                {selectedType === 'all' ? 'No posts yet' : `No ${selectedType}s yet`}
              </h3>
              <p className="text-text-secondary mb-6">
                Start the conversation by creating your first post.
              </p>
              <Button 
                variant="primary" 
                onClick={() => {
                  resetForm()
                  setIsCreateModalOpen(true)
                }}
              >
                <PlusIcon className="w-4 h-4 mr-2" />
                Create Your First Post
              </Button>
            </CardContent>
          </Card>
        ) : (
          filteredPosts.map((post) => (
            <PostCard key={post.post_id} post={post} />
          ))
        )}
      </div>

      {/* Create Post Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Create New Post"
      >
        <form onSubmit={handleCreatePost} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Post Type
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, type: 'discussion' })}
                className={`p-3 rounded-lg border text-left transition-colors ${
                  formData.type === 'discussion'
                    ? 'border-accent bg-accent/5 text-accent'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <ChatBubbleLeftRightIcon className="w-5 h-5 mb-2" />
                <div className="font-medium text-sm">Discussion</div>
                <div className="text-xs text-text-secondary">General conversation</div>
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, type: 'announcement' })}
                className={`p-3 rounded-lg border text-left transition-colors ${
                  formData.type === 'announcement'
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <MegaphoneIcon className="w-5 h-5 mb-2" />
                <div className="font-medium text-sm">Announcement</div>
                <div className="text-xs text-text-secondary">Important updates</div>
              </button>
            </div>
          </div>
          
          <Input
            label="Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="What's this post about?"
            required
          />
          
          <Input
            label="Content"
            variant="textarea"
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            placeholder="Share your thoughts..."
            required
            className="min-h-[120px]"
          />
          
          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsCreateModalOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" className="flex-1">
              Publish Post
            </Button>
          </div>
        </form>
      </Modal>

      {/* Community Guidelines */}
      <Card className="mt-8">
        <CardHeader>
          <div className="flex items-center space-x-2">
            <UserGroupIcon className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-text-primary">Community Guidelines</h3>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-medium text-text-primary mb-2">Announcements</h4>
              <ul className="space-y-1 text-text-secondary">
                <li>• Official club communications</li>
                <li>• Event notifications</li>
                <li>• Important updates</li>
                <li>• Policy changes</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-text-primary mb-2">Discussions</h4>
              <ul className="space-y-1 text-text-secondary">
                <li>• General conversations</li>
                <li>• Questions and answers</li>
                <li>• Member interactions</li>
                <li>• Feedback and suggestions</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Communication