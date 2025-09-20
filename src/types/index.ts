export interface Club {
  club_id: string;
  name: string;
  description: string;
  contact_email: string;
  logo_url?: string;
  website_url?: string;
}

export interface Member {
  member_id: string;
  club_id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  membership_type: 'basic' | 'premium' | 'lifetime';
  join_date: string;
  status: 'active' | 'inactive' | 'pending';
  payment_history: PaymentRecord[];
}

export interface PaymentRecord {
  id: string;
  amount: number;
  date: string;
  type: 'membership' | 'event' | 'booking';
  status: 'paid' | 'pending' | 'failed';
}

export interface Event {
  event_id: string;
  club_id: string;
  title: string;
  description: string;
  start_time: string;
  end_time: string;
  location: string;
  rsvp_deadline: string;
  max_attendees?: number;
  booking_fee?: number;
  attendees: string[]; // member_ids
}

export interface Post {
  post_id: string;
  club_id: string;
  member_id: string;
  title: string;
  content: string;
  created_at: string;
  type: 'announcement' | 'discussion';
  author_name: string;
}

export interface Booking {
  booking_id: string;
  event_id: string;
  member_id: string;
  booking_time: string;
}