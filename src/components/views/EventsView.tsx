import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Plus, DollarSign } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input, Textarea } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { useClub } from '../../context/ClubContext';
import { Event } from '../../types';

export function EventsView() {
  const { events, addEvent, rsvpEvent, members } = useClub();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const upcomingEvents = events.filter(event => new Date(event.start_time) > new Date());
  const pastEvents = events.filter(event => new Date(event.start_time) <= new Date());

  const handleCreateEvent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newEvent = {
      club_id: '1',
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      start_time: new Date(`${formData.get('date')}T${formData.get('startTime')}`).toISOString(),
      end_time: new Date(`${formData.get('date')}T${formData.get('endTime')}`).toISOString(),
      location: formData.get('location') as string,
      rsvp_deadline: new Date(`${formData.get('rsvpDate')}T${formData.get('rsvpTime')}`).toISOString(),
      max_attendees: parseInt(formData.get('maxAttendees') as string) || undefined,
      booking_fee: parseFloat(formData.get('bookingFee') as string) || undefined,
      attendees: [],
    };

    addEvent(newEvent);
    setIsCreateModalOpen(false);
  };

  const handleRSVP = (eventId: string, memberId: string = '1') => {
    rsvpEvent(eventId, memberId);
  };

  const isRSVPed = (event: Event, memberId: string = '1') => {
    return event.attendees.includes(memberId);
  };

  const getAttendeeNames = (event: Event) => {
    return event.attendees
      .map(id => {
        const member = members.find(m => m.member_id === id);
        return member ? `${member.first_name} ${member.last_name}` : 'Unknown';
      })
      .slice(0, 3);
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Events</h1>
          <p className="text-text-secondary">Manage club events and bookings</p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)} className="flex items-center gap-2">
          <Plus size={20} />
          Create Event
        </Button>
      </div>

      {/* Upcoming Events */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-text-primary">Upcoming Events</h2>
        {upcomingEvents.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {upcomingEvents.map((event) => {
              const startDateTime = formatDateTime(event.start_time);
              const endDateTime = formatDateTime(event.end_time);
              const attendeeNames = getAttendeeNames(event);
              
              return (
                <Card key={event.event_id} variant="featured">
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-semibold text-text-primary">{event.title}</h3>
                          <p className="text-text-secondary">{event.description}</p>
                        </div>
                        {event.booking_fee && (
                          <div className="flex items-center gap-1 text-green-600 bg-green-100 px-2 py-1 rounded-full">
                            <DollarSign size={14} />
                            <span className="text-sm font-medium">{event.booking_fee}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-text-secondary">
                          <Calendar size={16} />
                          <span>{startDateTime.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-text-secondary">
                          <Clock size={16} />
                          <span>{startDateTime.time} - {endDateTime.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-text-secondary">
                          <MapPin size={16} />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-text-secondary">
                          <Users size={16} />
                          <span>
                            {event.attendees.length} attending
                            {event.max_attendees && ` / ${event.max_attendees} max`}
                          </span>
                        </div>
                      </div>

                      {attendeeNames.length > 0 && (
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-text-secondary">Attendees:</span>
                          <div className="flex flex-wrap gap-1">
                            {attendeeNames.map((name, index) => (
                              <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                                {name}
                              </span>
                            ))}
                            {event.attendees.length > 3 && (
                              <span className="text-xs text-text-secondary">
                                +{event.attendees.length - 3} more
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                        <Button
                          variant={isRSVPed(event) ? "outline" : "primary"}
                          size="sm"
                          onClick={() => handleRSVP(event.event_id)}
                        >
                          {isRSVPed(event) ? 'Cancel RSVP' : 'RSVP'}
                        </Button>
                        <Button variant="ghost" size="sm">
                          View Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card>
            <CardContent className="text-center py-12">
              <Calendar className="mx-auto h-12 w-12 text-text-secondary mb-4" />
              <p className="text-text-secondary">No upcoming events scheduled</p>
              <Button onClick={() => setIsCreateModalOpen(true)} className="mt-4">
                Create Your First Event
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-text-primary">Past Events</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {pastEvents.map((event) => {
              const startDateTime = formatDateTime(event.start_time);
              
              return (
                <Card key={event.event_id}>
                  <CardContent>
                    <div className="space-y-3 opacity-75">
                      <div>
                        <h3 className="text-lg font-semibold text-text-primary">{event.title}</h3>
                        <p className="text-text-secondary text-sm">{event.description}</p>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-text-secondary">
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          <span>{startDateTime.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users size={14} />
                          <span>{event.attendees.length} attended</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Create Event Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Create New Event"
        maxWidth="xl"
      >
        <form onSubmit={handleCreateEvent} className="space-y-4">
          <Input
            name="title"
            label="Event Title"
            required
            placeholder="Enter event title"
          />
          
          <Textarea
            name="description"
            label="Description"
            placeholder="Describe your event"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              name="date"
              type="date"
              label="Event Date"
              required
            />
            <Input
              name="location"
              label="Location"
              required
              placeholder="Enter event location"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              name="startTime"
              type="time"
              label="Start Time"
              required
            />
            <Input
              name="endTime"
              type="time"
              label="End Time"
              required
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              name="rsvpDate"
              type="date"
              label="RSVP Deadline Date"
              required
            />
            <Input
              name="rsvpTime"
              type="time"
              label="RSVP Deadline Time"
              required
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              name="maxAttendees"
              type="number"
              label="Max Attendees (Optional)"
              placeholder="Leave empty for unlimited"
            />
            <Input
              name="bookingFee"
              type="number"
              step="0.01"
              label="Booking Fee (Optional)"
              placeholder="0.00"
            />
          </div>
          
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsCreateModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              Create Event
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}