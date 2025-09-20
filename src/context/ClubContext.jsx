import React, { createContext, useContext, useState } from 'react'

const ClubContext = createContext()

export const useClub = () => {
  const context = useContext(ClubContext)
  if (!context) {
    throw new Error('useClub must be used within a ClubProvider')
  }
  return context
}

const mockClubData = {
  club_id: '1',
  name: 'Downtown Soccer Club',
  description: 'A passionate community of soccer enthusiasts building skills and friendships through sport.',
  contact_email: 'info@downtownsoccer.com',
  logo_url: '/soccer-logo.png',
  website_url: 'https://downtownsoccer.com'
}

const mockMembers = [
  {
    member_id: '1',
    club_id: '1',
    user_id: '1',
    first_name: 'John',
    last_name: 'Smith',
    email: 'john.smith@email.com',
    phone: '+1-555-0123',
    membership_type: 'Premium',
    join_date: '2024-01-15',
    status: 'Active',
    payment_history: ['2024-01-15: $79 - Premium Membership']
  },
  {
    member_id: '2',
    club_id: '1',
    user_id: '2',
    first_name: 'Sarah',
    last_name: 'Johnson',
    email: 'sarah.j@email.com',
    phone: '+1-555-0124',
    membership_type: 'Basic',
    join_date: '2024-02-01',
    status: 'Active',
    payment_history: ['2024-02-01: $29 - Basic Membership']
  },
  {
    member_id: '3',
    club_id: '1',
    user_id: '3',
    first_name: 'Mike',
    last_name: 'Chen',
    email: 'mike.chen@email.com',
    phone: '+1-555-0125',
    membership_type: 'Premium',
    join_date: '2024-01-20',
    status: 'Active',
    payment_history: ['2024-01-20: $79 - Premium Membership']
  }
]

const mockEvents = [
  {
    event_id: '1',
    club_id: '1',
    title: 'Weekly Training Session',
    description: 'Regular practice session focusing on ball control and team tactics.',
    start_time: '2024-12-20T18:00:00',
    end_time: '2024-12-20T20:00:00',
    location: 'Central Park Field A',
    rsvp_deadline: '2024-12-19T12:00:00',
    max_attendees: 25,
    booking_fee: 0,
    attendees: ['1', '2']
  },
  {
    event_id: '2',
    club_id: '1',
    title: 'Friendly Match vs City FC',
    description: 'Competitive friendly match against our local rivals.',
    start_time: '2024-12-22T14:00:00',
    end_time: '2024-12-22T16:00:00',
    location: 'City Stadium',
    rsvp_deadline: '2024-12-21T18:00:00',
    max_attendees: 18,
    booking_fee: 10,
    attendees: ['1', '3']
  }
]

const mockPosts = [
  {
    post_id: '1',
    club_id: '1',
    member_id: '1',
    title: 'Welcome to the new season!',
    content: 'Excited to kick off another amazing season with everyone. Training starts this week!',
    created_at: '2024-12-15T10:00:00',
    type: 'announcement',
    author_name: 'John Smith'
  },
  {
    post_id: '2',
    club_id: '1',
    member_id: '2',
    title: 'Equipment sharing',
    content: 'Does anyone have spare shin guards I could borrow for tomorrows match?',
    created_at: '2024-12-16T14:30:00',
    type: 'discussion',
    author_name: 'Sarah Johnson'
  }
]

export const ClubProvider = ({ children }) => {
  const [club, setClub] = useState(mockClubData)
  const [members, setMembers] = useState(mockMembers)
  const [events, setEvents] = useState(mockEvents)
  const [posts, setPosts] = useState(mockPosts)

  const addMember = (memberData) => {
    const newMember = {
      ...memberData,
      member_id: String(members.length + 1),
      club_id: club.club_id,
      join_date: new Date().toISOString().split('T')[0],
      status: 'Active',
      payment_history: []
    }
    setMembers([...members, newMember])
  }

  const updateMember = (memberId, updates) => {
    setMembers(members.map(member => 
      member.member_id === memberId ? { ...member, ...updates } : member
    ))
  }

  const addEvent = (eventData) => {
    const newEvent = {
      ...eventData,
      event_id: String(events.length + 1),
      club_id: club.club_id,
      attendees: []
    }
    setEvents([...events, newEvent])
  }

  const updateEvent = (eventId, updates) => {
    setEvents(events.map(event => 
      event.event_id === eventId ? { ...event, ...updates } : event
    ))
  }

  const rsvpToEvent = (eventId, memberId) => {
    setEvents(events.map(event => 
      event.event_id === eventId 
        ? { ...event, attendees: [...event.attendees, memberId] }
        : event
    ))
  }

  const addPost = (postData) => {
    const newPost = {
      ...postData,
      post_id: String(posts.length + 1),
      club_id: club.club_id,
      created_at: new Date().toISOString()
    }
    setPosts([newPost, ...posts])
  }

  const value = {
    club,
    setClub,
    members,
    addMember,
    updateMember,
    events,
    addEvent,
    updateEvent,
    rsvpToEvent,
    posts,
    addPost
  }

  return (
    <ClubContext.Provider value={value}>
      {children}
    </ClubContext.Provider>
  )
}