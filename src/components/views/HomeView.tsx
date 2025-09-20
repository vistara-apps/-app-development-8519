import React from 'react';
import { Calendar, Users, MessageSquare, TrendingUp } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { useClub } from '../../context/ClubContext';

export function HomeView() {
  const { currentClub, members, events, posts } = useClub();

  const stats = [
    {
      name: 'Total Members',
      value: members.length,
      icon: Users,
      change: '+2 this month',
      changeType: 'positive' as const,
    },
    {
      name: 'Upcoming Events',
      value: events.filter(event => new Date(event.start_time) > new Date()).length,
      icon: Calendar,
      change: '3 this week',
      changeType: 'neutral' as const,
    },
    {
      name: 'Recent Posts',
      value: posts.length,
      icon: MessageSquare,
      change: '5 this week',
      changeType: 'positive' as const,
    },
    {
      name: 'Revenue',
      value: '$2,340',
      icon: TrendingUp,
      change: '+12% from last month',
      changeType: 'positive' as const,
    },
  ];

  const upcomingEvents = events
    .filter(event => new Date(event.start_time) > new Date())
    .slice(0, 3);

  const recentPosts = posts.slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-accent text-white rounded-lg p-8 md:p-12">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to {currentClub?.name}
          </h1>
          <p className="text-xl md:text-2xl mb-6 opacity-90">
            {currentClub?.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="secondary" size="lg">
              Join Our Club
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              Learn More
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.name}>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-text-secondary">
                      {stat.name}
                    </p>
                    <p className="text-2xl font-bold text-text-primary">
                      {stat.value}
                    </p>
                  </div>
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <div className="mt-2">
                  <span className={`text-sm ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-text-secondary'
                  }`}>
                    {stat.change}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.length > 0 ? (
                upcomingEvents.map((event) => (
                  <div key={event.event_id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                    <div>
                      <h4 className="font-medium text-text-primary">{event.title}</h4>
                      <p className="text-sm text-text-secondary">
                        {new Date(event.start_time).toLocaleDateString()} at {event.location}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-primary">
                        {event.attendees.length} attending
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-text-secondary">No upcoming events</p>
              )}
              <Button variant="outline" className="w-full">
                View All Events
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Posts */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Posts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPosts.length > 0 ? (
                recentPosts.map((post) => (
                  <div key={post.post_id} className="p-3 bg-gray-50 rounded-md">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-text-primary">{post.title}</h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        post.type === 'announcement' 
                          ? 'bg-accent text-white' 
                          : 'bg-gray-200 text-text-secondary'
                      }`}>
                        {post.type}
                      </span>
                    </div>
                    <p className="text-sm text-text-secondary line-clamp-2">
                      {post.content}
                    </p>
                    <p className="text-xs text-text-secondary mt-2">
                      By {post.author_name} • {new Date(post.created_at).toLocaleDateString()}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-text-secondary">No recent posts</p>
              )}
              <Button variant="outline" className="w-full">
                View Community
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}