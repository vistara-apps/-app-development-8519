import React from 'react'
import { Link } from 'react-router-dom'
import { 
  UsersIcon, 
  CalendarDaysIcon, 
  ChatBubbleLeftRightIcon, 
  GlobeAltIcon,
  CheckIcon 
} from '@heroicons/react/24/outline'
import Button from '../components/ui/Button'
import Card, { CardContent } from '../components/ui/Card'

const LandingPage = () => {
  const features = [
    {
      name: 'Membership Management',
      description: 'Centralized hub for member data, onboarding, and retention tracking.',
      icon: UsersIcon,
    },
    {
      name: 'Event & Booking Coordination',
      description: 'Effortless scheduling, promotion, and management of club events.',
      icon: CalendarDaysIcon,
    },
    {
      name: 'Member Communication',
      description: 'Facilitating discussions, announcements, and member interaction.',
      icon: ChatBubbleLeftRightIcon,
    },
    {
      name: 'Public Club Information',
      description: 'Showcase activities, achievements, and attract new members.',
      icon: GlobeAltIcon,
    },
  ]

  const pricing = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      description: 'Perfect for small clubs getting started',
      features: ['Up to 10 members', 'Basic event management', 'Community posts', 'Email support'],
      maxMembers: '≤10 members',
      popular: false
    },
    {
      name: 'Growth',
      price: '$29',
      period: '/month',
      description: 'Ideal for growing clubs',
      features: ['Up to 50 members', 'Advanced event features', 'Payment processing', 'Priority support'],
      maxMembers: '≤50 members',
      popular: true
    },
    {
      name: 'Professional',
      price: '$79',
      period: '/month',
      description: 'For established clubs',
      features: ['Up to 150 members', 'Custom branding', 'Analytics dashboard', 'Phone support'],
      maxMembers: '≤150 members',
      popular: false
    }
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-blue-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                We lean into local sports clubs, memberships to and fair community systems
              </h1>
              <p className="text-xl sm:text-2xl mb-8 text-blue-100">
                ClubSphere helps sports clubs manage memberships, coordinate events, and build stronger communities with ease.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/dashboard">
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                    Get Started Free
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary">
                  Watch Demo
                </Button>
              </div>
            </div>
            <div className="relative lg:block hidden">
              <div className="relative bg-white rounded-2xl shadow-2xl p-6 max-w-sm mx-auto">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <UsersIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-text-primary">$1,850.00</div>
                      <div className="text-sm text-text-secondary">Monthly Revenue</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-text-secondary">Active Members</span>
                      <span className="font-medium text-text-primary">47</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-text-secondary">Upcoming Events</span>
                      <span className="font-medium text-text-primary">8</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-text-secondary">Messages</span>
                      <span className="font-medium text-text-primary">23</span>
                    </div>
                  </div>
                  <div className="pt-4 border-t">
                    <div className="text-xs text-text-secondary mb-2">Recent Activity</div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                        <span className="text-xs text-text-secondary">New member joined</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-xs text-text-secondary">Training session tomorrow</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-headline text-text-primary mb-4">
              Everything you need to manage your sports club
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              From membership management to event coordination, ClubSphere provides all the tools you need to build a thriving sports community.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={feature.name} className="text-center animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="pt-8">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">{feature.name}</h3>
                  <p className="text-text-secondary text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-bg">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-headline text-text-primary mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Choose the plan that fits your club's size and needs. All plans include our core features with no hidden fees.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricing.map((plan, index) => (
              <Card 
                key={plan.name} 
                variant={plan.popular ? 'featured' : 'default'}
                className={`relative animate-fade-in ${plan.popular ? 'scale-105' : ''}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardContent className="pt-8">
                  <div className="text-center mb-6">
                    <h3 className="text-lg font-semibold text-text-primary mb-2">{plan.name}</h3>
                    <div className="flex items-baseline justify-center mb-2">
                      <span className="text-4xl font-bold text-text-primary">{plan.price}</span>
                      <span className="text-text-secondary ml-1">{plan.period}</span>
                    </div>
                    <p className="text-sm text-text-secondary mb-4">{plan.description}</p>
                    <div className="text-sm font-medium text-accent">{plan.maxMembers}</div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm">
                        <CheckIcon className="w-4 h-4 text-accent mr-3 flex-shrink-0" />
                        <span className="text-text-primary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/dashboard" className="block">
                    <Button 
                      variant={plan.popular ? 'primary' : 'outline'} 
                      className="w-full"
                    >
                      {plan.name === 'Free' ? 'Get Started' : 'Start Free Trial'}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-headline mb-4">
            Ready to transform your sports club?
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Join hundreds of clubs already using ClubSphere to manage their communities more effectively.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                Start Your Free Trial
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage