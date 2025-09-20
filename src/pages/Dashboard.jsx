import React from 'react'
import { Link } from 'react-router-dom'
import { 
  UsersIcon, 
  CalendarDaysIcon, 
  ChatBubbleLeftRightIcon,
  TrendingUpIcon,
  ClockIcon,
  UserPlusIcon
} from '@heroicons/react/24/outline'
import Card, { CardContent, CardHeader } from '../components/ui/Card'
import Button from '../components/ui/Button'
import { useClub } from '../context/ClubContext'
import { format } from 'date-fns'

const Dashboard = () => {
  const { club, members, events, posts } = useClub()

  const stats = [
    {
      name: 'Total Members',
      value: members.length,
      icon: UsersIcon,
      change: '+12%',
      changeType: 'increase'
    },
    {
      name: 'Upcoming Events',
      value: events.filter(event => new Date(event.start_time) > new Date()).length,
      icon: CalendarDaysIcon,
      change: '+3',
      changeType: 'increase'
    },
    {
      name: 'Recent Posts',
      value: posts.length,
      icon: ChatBubbleLeftRightIcon,
      change: '+5',
      changeType: 'increase'
    },
    {
      name: 'Monthly Revenue',
      value: '$1,850',
      icon: TrendingUpIcon,
      change: '+8%',
      changeType: 'increase'
    }
  ]

  const recentEvents = events
    .filter(event => new Date(event.start_time) > new Date())
    .sort((a, b) => new Date(a.start_time) - new Date(b.start_time))
    .slice(0, 3)

  const recentMembers = members
    .sort((a, b) => new Date(b.join_date) - new Date(a.join_date))
    .slice(0, 4)

  const recentPosts = posts.slice(0, 3)

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-headline text-text-primary mb-2">
          Welcome back to {club.name}
        </h1>
        <p className="text-text-secondary">
          Here's what's happening with your club today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={stat.name} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-text-secondary">{stat.name}</p>
                  <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                </div>
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <span className={`text-sm font-medium ${
                  stat.changeType === 'increase' ? 'text-accent' : 'text-red-600'
                }`}>
                  {stat.change}
                </span>
                <span className="text-sm text-text-secondary ml-1">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Events */}
        <Card className="animate-slide-up">
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-text-primary">Upcoming Events</h3>
              <Link to="/events">
                <Button variant="ghost" size="sm">View All</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentEvents.length === 0 ? (
                <div className="text-center py-8">
                  <CalendarDaysIcon className="w-8 h-8 text-text-secondary mx-auto mb-2" />
                  <p className="text-text-secondary">No upcoming events</p>
                  <Link to="/events" className="inline-block mt-2">
                    <Button variant="primary" size="sm">Create Event</Button>
                  </Link>
                </div>
              ) : (
                recentEvents.map((event) => (
                  <div key={event.event_id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <CalendarDaysIcon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-text-primary truncate">
                        {event.title}
                      </h4>
                      <div className="flex items-center text-xs text-text-secondary mt-1">
                        <ClockIcon className="w-3 h-3 mr-1" />
                        {format(new Date(event.start_time), 'MMM d, yyyy h:mm a')}
                      </div>
                      <p className="text-xs text-text-secondary mt-1">{event.location}</p>
                    </div>
                    <div className="text-xs text-text-secondary">
                      {event.attendees.length}/{event.max_attendees}
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Members */}
        <Card className="animate-slide-up" style={{ animationDelay: '100ms' }}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-text-primary">Recent Members</h3>
              <Link to="/members">
                <Button variant="ghost" size="sm">View All</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentMembers.map((member) => (
                <div key={member.member_id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium text-accent">
                      {member.first_name[0]}{member.last_name[0]}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary">
                      {member.first_name} {member.last_name}
                    </p>
                    <p className="text-xs text-text-secondary">{member.membership_type}</p>
                  </div>
                  <div className="text-xs text-text-secondary">
                    {format(new Date(member.join_date), 'MMM d')}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t">
              <Link to="/members" className="block">
                <Button variant="outline" size="sm" className="w-full">
                  <UserPlusIcon className="w-4 h-4 mr-2" />
                  Add New Member
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Recent Posts */}
        <Card className="lg:col-span-2 animate-slide-up" style={{ animationDelay: '200ms' }}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-text-primary">Recent Posts</h3>
              <Link to="/communication">
                <Button variant="ghost" size="sm">View All</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPosts.length === 0 ? (
                <div className="text-center py-8">
                  <ChatBubbleLeftRightIcon className="w-8 h-8 text-text-secondary mx-auto mb-2" />
                  <p className="text-text-secondary">No recent posts</p>
                  <Link to="/communication" className="inline-block mt-2">
                    <Button variant="primary" size="sm">Create Post</Button>
                  </Link>
                </div>
              ) : (
                recentPosts.map((post) => (
                  <div key={post.post_id} className="border-l-4 border-primary pl-4 py-2">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            post.type === 'announcement' 
                              ? 'bg-primary/10 text-primary' 
                              : 'bg-accent/10 text-accent'
                          }`}>
                            {post.type}
                          </span>
                          <span className="text-xs text-text-secondary">
                            by {post.author_name}
                          </span>
                        </div>
                        <h4 className="font-medium text-text-primary mb-1">{post.title}</h4>
                        <p className="text-sm text-text-secondary line-clamp-2">{post.content}</p>
                      </div>
                      <div className="text-xs text-text-secondary ml-4 flex-shrink-0">
                        {format(new Date(post.created_at), 'MMM d')}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <Card className="animate-fade-in">
          <CardHeader>
            <h3 className="text-lg font-semibold text-text-primary">Quick Actions</h3>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link to="/members" className="block">
                <Button variant="outline" className="w-full">
                  <UserPlusIcon className="w-4 h-4 mr-2" />
                  Add Member
                </Button>
              </Link>
              <Link to="/events" className="block">
                <Button variant="outline" className="w-full">
                  <CalendarDaysIcon className="w-4 h-4 mr-2" />
                  Create Event
                </Button>
              </Link>
              <Link to="/communication" className="block">
                <Button variant="outline" className="w-full">
                  <ChatBubbleLeftRightIcon className="w-4 h-4 mr-2" />
                  New Post
                </Button>
              </Link>
              <Link to="/club-profile" className="block">
                <Button variant="outline" className="w-full">
                  <TrendingUpIcon className="w-4 h-4 mr-2" />
                  Club Settings
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard