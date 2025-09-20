import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Club, Member, Event, Post, PaymentRecord } from '../types';

interface ClubContextType {
  currentClub: Club | null;
  members: Member[];
  events: Event[];
  posts: Post[];
  setCurrentClub: (club: Club) => void;
  addMember: (member: Omit<Member, 'member_id'>) => void;
  updateMember: (memberId: string, updates: Partial<Member>) => void;
  deleteMember: (memberId: string) => void;
  addEvent: (event: Omit<Event, 'event_id'>) => void;
  updateEvent: (eventId: string, updates: Partial<Event>) => void;
  deleteEvent: (eventId: string) => void;
  rsvpEvent: (eventId: string, memberId: string) => void;
  addPost: (post: Omit<Post, 'post_id' | 'created_at'>) => void;
  deletePost: (postId: string) => void;
}

const ClubContext = createContext<ClubContextType | undefined>(undefined);

// Mock data for demonstration
const mockClub: Club = {
  club_id: '1',
  name: 'Phoenix Basketball Club',
  description: 'A competitive basketball club for players of all skill levels',
  contact_email: 'info@phoenixbasketball.com',
  logo_url: '/logo.png',
  website_url: 'https://phoenixbasketball.com'
};

const mockMembers: Member[] = [
  {
    member_id: '1',
    club_id: '1',
    user_id: '1',
    first_name: 'John',
    last_name: 'Smith',
    email: 'john.smith@email.com',
    phone: '+1234567890',
    membership_type: 'premium',
    join_date: '2024-01-15',
    status: 'active',
    payment_history: [
      { id: '1', amount: 79, date: '2024-01-15', type: 'membership', status: 'paid' }
    ]
  },
  {
    member_id: '2',
    club_id: '1',
    user_id: '2',
    first_name: 'Sarah',
    last_name: 'Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1234567891',
    membership_type: 'basic',
    join_date: '2024-02-01',
    status: 'active',
    payment_history: [
      { id: '2', amount: 29, date: '2024-02-01', type: 'membership', status: 'paid' }
    ]
  },
  {
    member_id: '3',
    club_id: '1',
    user_id: '3',
    first_name: 'Mike',
    last_name: 'Davis',
    email: 'mike.davis@email.com',
    membership_type: 'basic',
    join_date: '2024-02-15',
    status: 'pending',
    payment_history: []
  }
];

const mockEvents: Event[] = [
  {
    event_id: '1',
    club_id: '1',
    title: 'Weekly Training Session',
    description: 'Regular training session for all members',
    start_time: '2024-12-25T18:00:00Z',
    end_time: '2024-12-25T20:00:00Z',
    location: 'Main Court',
    rsvp_deadline: '2024-12-24T12:00:00Z',
    max_attendees: 20,
    booking_fee: 5,
    attendees: ['1', '2']
  },
  {
    event_id: '2',
    club_id: '1',
    title: 'Championship Match',
    description: 'Final match of the season against City Rivals',
    start_time: '2024-12-28T14:00:00Z',
    end_time: '2024-12-28T16:00:00Z',
    location: 'Downtown Arena',
    rsvp_deadline: '2024-12-26T23:59:59Z',
    max_attendees: 50,
    attendees: ['1']
  }
];

const mockPosts: Post[] = [
  {
    post_id: '1',
    club_id: '1',
    member_id: '1',
    title: 'Welcome New Members!',
    content: 'We are excited to welcome our new members to Phoenix Basketball Club. Looking forward to great games ahead!',
    created_at: '2024-12-20T10:00:00Z',
    type: 'announcement',
    author_name: 'John Smith'
  },
  {
    post_id: '2',
    club_id: '1',
    member_id: '2',
    title: 'Training Schedule Update',
    content: 'Please note that next week\'s training will be moved to Thursday due to court maintenance.',
    created_at: '2024-12-22T14:30:00Z',
    type: 'announcement',
    author_name: 'Sarah Johnson'
  }
];

export function ClubProvider({ children }: { children: ReactNode }) {
  const [currentClub, setCurrentClub] = useState<Club | null>(mockClub);
  const [members, setMembers] = useState<Member[]>(mockMembers);
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [posts, setPosts] = useState<Post[]>(mockPosts);

  const addMember = (memberData: Omit<Member, 'member_id'>) => {
    const newMember: Member = {
      ...memberData,
      member_id: Date.now().toString(),
    };
    setMembers(prev => [...prev, newMember]);
  };

  const updateMember = (memberId: string, updates: Partial<Member>) => {
    setMembers(prev => prev.map(member => 
      member.member_id === memberId ? { ...member, ...updates } : member
    ));
  };

  const deleteMember = (memberId: string) => {
    setMembers(prev => prev.filter(member => member.member_id !== memberId));
  };

  const addEvent = (eventData: Omit<Event, 'event_id'>) => {
    const newEvent: Event = {
      ...eventData,
      event_id: Date.now().toString(),
    };
    setEvents(prev => [...prev, newEvent]);
  };

  const updateEvent = (eventId: string, updates: Partial<Event>) => {
    setEvents(prev => prev.map(event => 
      event.event_id === eventId ? { ...event, ...updates } : event
    ));
  };

  const deleteEvent = (eventId: string) => {
    setEvents(prev => prev.filter(event => event.event_id !== eventId));
  };

  const rsvpEvent = (eventId: string, memberId: string) => {
    setEvents(prev => prev.map(event => 
      event.event_id === eventId 
        ? { 
            ...event, 
            attendees: event.attendees.includes(memberId) 
              ? event.attendees.filter(id => id !== memberId)
              : [...event.attendees, memberId]
          }
        : event
    ));
  };

  const addPost = (postData: Omit<Post, 'post_id' | 'created_at'>) => {
    const newPost: Post = {
      ...postData,
      post_id: Date.now().toString(),
      created_at: new Date().toISOString(),
    };
    setPosts(prev => [newPost, ...prev]);
  };

  const deletePost = (postId: string) => {
    setPosts(prev => prev.filter(post => post.post_id !== postId));
  };

  return (
    <ClubContext.Provider value={{
      currentClub,
      members,
      events,
      posts,
      setCurrentClub,
      addMember,
      updateMember,
      deleteMember,
      addEvent,
      updateEvent,
      deleteEvent,
      rsvpEvent,
      addPost,
      deletePost,
    }}>
      {children}
    </ClubContext.Provider>
  );
}

export function useClub() {
  const context = useContext(ClubContext);
  if (context === undefined) {
    throw new Error('useClub must be used within a ClubProvider');
  }
  return context;
}