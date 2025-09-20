import React, { useState } from 'react'
import { 
  BuildingStorefrontIcon,
  EnvelopeIcon,
  GlobeAltIcon,
  PhotoIcon,
  PencilIcon,
  CheckIcon
} from '@heroicons/react/24/outline'
import Card, { CardContent, CardHeader } from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { useClub } from '../context/ClubContext'

const ClubProfile = () => {
  const { club, setClub } = useClub()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: club.name,
    description: club.description,
    contact_email: club.contact_email,
    website_url: club.website_url
  })

  const handleSave = (e) => {
    e.preventDefault()
    setClub({ ...club, ...formData })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setFormData({
      name: club.name,
      description: club.description,
      contact_email: club.contact_email,
      website_url: club.website_url
    })
    setIsEditing(false)
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-headline text-text-primary mb-2">Club Profile</h1>
          <p className="text-text-secondary">Manage your club's public information and settings.</p>
        </div>
        {!isEditing && (
          <Button 
            variant="primary" 
            onClick={() => setIsEditing(true)}
            className="mt-4 sm:mt-0"
          >
            <PencilIcon className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Profile */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold text-text-primary">Club Information</h3>
            </CardHeader>
            <CardContent>
              {isEditing ? (
                <form onSubmit={handleSave} className="space-y-6">
                  <Input
                    label="Club Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                  
                  <Input
                    label="Description"
                    variant="textarea"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="min-h-[120px]"
                    required
                  />
                  
                  <Input
                    label="Contact Email"
                    type="email"
                    value={formData.contact_email}
                    onChange={(e) => setFormData({ ...formData, contact_email: e.target.value })}
                    required
                  />
                  
                  <Input
                    label="Website URL"
                    type="url"
                    value={formData.website_url}
                    onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
                    placeholder="https://..."
                  />
                  
                  <div className="flex space-x-3 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCancel}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button type="submit" variant="primary" className="flex-1">
                      <CheckIcon className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <BuildingStorefrontIcon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-text-primary mb-2">{club.name}</h2>
                      <p className="text-text-secondary leading-relaxed">{club.description}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t">
                    <div className="flex items-center space-x-3">
                      <EnvelopeIcon className="w-5 h-5 text-text-secondary" />
                      <div>
                        <div className="text-sm text-text-secondary">Contact Email</div>
                        <div className="font-medium text-text-primary">{club.contact_email}</div>
                      </div>
                    </div>
                    
                    {club.website_url && (
                      <div className="flex items-center space-x-3">
                        <GlobeAltIcon className="w-5 h-5 text-text-secondary" />
                        <div>
                          <div className="text-sm text-text-secondary">Website</div>
                          <a 
                            href={club.website_url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="font-medium text-primary hover:underline"
                          >
                            {club.website_url.replace(/^https?:\/\//, '')}
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Club Logo */}
          <Card className="mt-8">
            <CardHeader>
              <h3 className="text-lg font-semibold text-text-primary">Club Logo</h3>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-6">
                <div className="w-24 h-24 bg-primary/10 rounded-lg flex items-center justify-center">
                  <PhotoIcon className="w-12 h-12 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-text-secondary mb-4">
                    Upload a logo to represent your club. Recommended size: 200x200px or larger.
                  </p>
                  <Button variant="outline" size="sm">
                    <PhotoIcon className="w-4 h-4 mr-2" />
                    Upload Logo
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Public Preview */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold text-text-primary">Public Preview</h3>
            </CardHeader>
            <CardContent>
              <p className="text-text-secondary text-sm mb-4">
                This is how your club appears to potential new members.
              </p>
              <div className="border rounded-lg p-4 bg-gray-50">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
                    <span className="text-white font-bold text-sm">
                      {club.name.split(' ').map(word => word[0]).join('').slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary text-sm">{club.name}</h4>
                    <p className="text-xs text-text-secondary">Sports Club</p>
                  </div>
                </div>
                <p className="text-xs text-text-secondary line-clamp-3">{club.description}</p>
                <Button size="sm" variant="primary" className="mt-3 w-full">
                  Join Club
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold text-text-primary">Quick Stats</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Profile Completeness</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div className="bg-accent h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-text-primary">85%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Last Updated</span>
                  <span className="text-sm font-medium text-text-primary">2 days ago</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Public Views</span>
                  <span className="text-sm font-medium text-text-primary">47 this month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Settings */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold text-text-primary">Settings</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-primary">Public Profile</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-accent"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-primary">New Member Notifications</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-accent"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-primary">Event Reminders</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-accent"></div>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ClubProfile