import React, { useState } from 'react'
import { 
  PlusIcon, 
  CalendarDaysIcon,
  MapPinIcon,
  ClockIcon,
  UsersIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline'
import Card, { CardContent, CardHeader } from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Modal from '../components/ui/Modal'
import { useClub } from '../context/ClubContext'
import { format, isAfter } from 'date-fns'

const Events = () => {
  const { events, addEvent, rsvpToEvent, members } = useClub()
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    start_time: '',
    end_time: '',
    location: '',
    max_attendees: '',
    booking_fee: ''
  })

  const upcomingEvents = events.filter(event => isAfter(new Date(event.start_time), new Date()))
  const pastEvents = events.filter(event => !isAfter(new Date(event.start_time), new Date()))

  const handleCreateEvent = (e) => {
    e.preventDefault()
    addEvent({
      ...formData,
      max_attendees: parseInt(formData.max_attendees),
      booking_fee: parseFloat(formData.booking_fee) || 0,
      rsvp_deadline: new Date(new Date(formData.start_time).getTime() - 24 * 60 * 60 * 1000).toISOString()
    })
    setFormData({
      title: '',
      description: '',
      start_time: '',
      end_time: '',
      location: '',
      max_attendees: '',
      booking_fee: ''
    })
    setIsCreateModalOpen(false)
  }

  const handleRSVP = (eventId) => {
    // For demo purposes, we'll use the first member
    if (members.length > 0) {
      rsvpToEvent(eventId, members[0].member_id)
    }
  }

  const openEventDetails = (event) => {
    setSelectedEvent(event)
    setIsDetailsModalOpen(true)
  }

  const getEventAttendees = (event) => {
    return members.filter(member => event.attendees.includes(member.member_id))
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      start_time: '',
      end_time: '',
      location: '',
      max_attendees: '',
      booking_fee: ''
    })
  }

  const EventCard = ({ event, isUpcoming = true }) => (
    <Card className="animate-fade-in hover:shadow-lg transition-shadow cursor-pointer" onClick={() => openEventDetails(event)}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-text-primary mb-2">{event.title}</h3>
            <p className="text-text-secondary text-sm line-clamp-2 mb-3">{event.description}</p>
          </div>
          {event.booking_fee > 0 && (
            <div className="ml-4 text-right">
              <div className="text-sm text-text-secondary">Fee</div>
              <div className="font-semibold text-accent">${event.booking_fee}</div>
            </div>
          )}
        </div>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-text-secondary">
            <ClockIcon className="w-4 h-4 mr-2" />
            {format(new Date(event.start_time), 'MMM d, yyyy h:mm a')} - {format(new Date(event.end_time), 'h:mm a')}
          </div>
          <div className="flex items-center text-sm text-text-secondary">
            <MapPinIcon className="w-4 h-4 mr-2" />
            {event.location}
          </div>
          <div className="flex items-center text-sm text-text-secondary">
            <UsersIcon className="w-4 h-4 mr-2" />
            {event.attendees.length} / {event.max_attendees} attendees
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex -space-x-2">
            {getEventAttendees(event).slice(0, 3).map((attendee, index) => (
              <div
                key={attendee.member_id}
                className="w-8 h-8 bg-accent/10 rounded-full border-2 border-white flex items-center justify-center"
                style={{ zIndex: 3 - index }}
              >
                <span className="text-xs font-medium text-accent">
                  {attendee.first_name[0]}{attendee.last_name[0]}
                </span>
              </div>
            ))}
            {event.attendees.length > 3 && (
              <div className="w-8 h-8 bg-gray-100 rounded-full border-2 border-white flex items-center justify-center text-xs text-text-secondary">
                +{event.attendees.length - 3}
              </div>
            )}
          </div>
          
          {isUpcoming && (
            <Button
              size="sm"
              variant={event.attendees.includes(members[0]?.member_id) ? "outline" : "primary"}
              onClick={(e) => {
                e.stopPropagation()
                handleRSVP(event.event_id)
              }}
            >
              {event.attendees.includes(members[0]?.member_id) ? 'Registered' : 'RSVP'}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-headline text-text-primary mb-2">Events</h1>
          <p className="text-text-secondary">Schedule and manage club events, training sessions, and matches.</p>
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
          Create Event
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-text-primary">{events.length}</div>
            <div className="text-sm text-text-secondary">Total Events</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-text-primary">{upcomingEvents.length}</div>
            <div className="text-sm text-text-secondary">Upcoming Events</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-text-primary">
              {events.reduce((total, event) => total + event.attendees.length, 0)}
            </div>
            <div className="text-sm text-text-secondary">Total RSVPs</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-text-primary">
              ${events.reduce((total, event) => total + (event.booking_fee * event.attendees.length), 0)}
            </div>
            <div className="text-sm text-text-secondary">Revenue</div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Events */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-text-primary mb-4">
          Upcoming Events ({upcomingEvents.length})
        </h2>
        {upcomingEvents.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <CalendarDaysIcon className="w-12 h-12 text-text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-primary mb-2">No upcoming events</h3>
              <p className="text-text-secondary mb-6">
                Create your first event to start engaging with your members.
              </p>
              <Button 
                variant="primary" 
                onClick={() => {
                  resetForm()
                  setIsCreateModalOpen(true)
                }}
              >
                <PlusIcon className="w-4 h-4 mr-2" />
                Create Your First Event
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {upcomingEvents.map((event) => (
              <EventCard key={event.event_id} event={event} isUpcoming={true} />
            ))}
          </div>
        )}
      </div>

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-text-primary mb-4">
            Past Events ({pastEvents.length})
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {pastEvents.map((event) => (
              <EventCard key={event.event_id} event={event} isUpcoming={false} />
            ))}
          </div>
        </div>
      )}

      {/* Create Event Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Create New Event"
      >
        <form onSubmit={handleCreateEvent} className="space-y-4">
          <Input
            label="Event Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
          <Input
            label="Description"
            variant="textarea"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Start Date & Time"
              type="datetime-local"
              value={formData.start_time}
              onChange={(e) => setFormData({ ...formData, start_time: e.target.value })}
              required
            />
            <Input
              label="End Date & Time"
              type="datetime-local"
              value={formData.end_time}
              onChange={(e) => setFormData({ ...formData, end_time: e.target.value })}
              required
            />
          </div>
          <Input
            label="Location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Max Attendees"
              type="number"
              value={formData.max_attendees}
              onChange={(e) => setFormData({ ...formData, max_attendees: e.target.value })}
              required
            />
            <Input
              label="Booking Fee ($)"
              type="number"
              step="0.01"
              value={formData.booking_fee}
              onChange={(e) => setFormData({ ...formData, booking_fee: e.target.value })}
              placeholder="0.00"
            />
          </div>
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
              Create Event
            </Button>
          </div>
        </form>
      </Modal>

      {/* Event Details Modal */}
      <Modal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        title="Event Details"
      >
        {selectedEvent && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">{selectedEvent.title}</h3>
              <p className="text-text-secondary">{selectedEvent.description}</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center text-sm">
                  <ClockIcon className="w-4 h-4 mr-2 text-text-secondary" />
                  <div>
                    <div className="font-medium text-text-primary">Start</div>
                    <div className="text-text-secondary">{format(new Date(selectedEvent.start_time), 'MMM d, yyyy h:mm a')}</div>
                  </div>
                </div>
                <div className="flex items-center text-sm">
                  <ClockIcon className="w-4 h-4 mr-2 text-text-secondary" />
                  <div>
                    <div className="font-medium text-text-primary">End</div>
                    <div className="text-text-secondary">{format(new Date(selectedEvent.end_time), 'MMM d, yyyy h:mm a')}</div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center text-sm">
                  <MapPinIcon className="w-4 h-4 mr-2 text-text-secondary" />
                  <div>
                    <div className="font-medium text-text-primary">Location</div>
                    <div className="text-text-secondary">{selectedEvent.location}</div>
                  </div>
                </div>
                {selectedEvent.booking_fee > 0 && (
                  <div className="flex items-center text-sm">
                    <CurrencyDollarIcon className="w-4 h-4 mr-2 text-text-secondary" />
                    <div>
                      <div className="font-medium text-text-primary">Fee</div>
                      <div className="text-text-secondary">${selectedEvent.booking_fee}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h4 className="font-medium text-text-primary mb-3">
                Attendees ({selectedEvent.attendees.length} / {selectedEvent.max_attendees})
              </h4>
              {getEventAttendees(selectedEvent).length === 0 ? (
                <div className="text-center py-4 text-text-secondary">
                  No attendees yet
                </div>
              ) : (
                <div className="space-y-2">
                  {getEventAttendees(selectedEvent).map((attendee) => (
                    <div key={attendee.member_id} className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                        <span className="text-xs font-medium text-accent">
                          {attendee.first_name[0]}{attendee.last_name[0]}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-text-primary">
                          {attendee.first_name} {attendee.last_name}
                        </div>
                        <div className="text-xs text-text-secondary">{attendee.membership_type}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {isAfter(new Date(selectedEvent.start_time), new Date()) && (
              <div className="pt-4 border-t">
                <Button
                  variant={selectedEvent.attendees.includes(members[0]?.member_id) ? "outline" : "primary"}
                  className="w-full"
                  onClick={() => {
                    handleRSVP(selectedEvent.event_id)
                    setIsDetailsModalOpen(false)
                  }}
                >
                  {selectedEvent.attendees.includes(members[0]?.member_id) ? 'Cancel RSVP' : 'RSVP to Event'}
                </Button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Events