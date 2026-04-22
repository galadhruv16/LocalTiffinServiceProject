import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  UtensilsCrossed, ChefHat, Clock, Star, ArrowRight,
  ShieldCheck, CalendarCheck, MapPin, Users
} from 'lucide-react';

const features = [
  {
    icon: ChefHat,
    title: 'Home-Cooked Meals',
    description: 'Discover authentic homemade food from talented local cooks in your neighborhood.',
  },
  {
    icon: CalendarCheck,
    title: 'Flexible Subscriptions',
    description: 'Subscribe to daily, weekly, or monthly meal plans. Pause or resume anytime.',
  },
  {
    icon: Clock,
    title: 'Fresh & On Time',
    description: 'Meals prepared fresh with love. Track your order status in real-time.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Providers',
    description: 'Every kitchen is verified and approved. Read reviews from real customers.',
  },
];

const stats = [
  { value: '50+', label: 'Local Kitchens' },
  { value: '1000+', label: 'Happy Customers' },
  { value: '5000+', label: 'Meals Delivered' },
  { value: '4.8', label: 'Average Rating' },
];

export default function Landing() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-orange-50 to-amber-50/50" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl" />

        <div className="container relative mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm font-medium animate-fade-in">
              <MapPin className="h-3.5 w-3.5 mr-1" />
              Serving Your Neighborhood
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 animate-slide-up">
              Home-Cooked Meals,{' '}
              <span className="bg-gradient-to-r from-primary via-orange-500 to-amber-500 bg-clip-text text-transparent">
                Delivered Fresh
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-slide-up stagger-1" style={{ opacity: 0 }}>
              Connect with local home cooks and tiffin providers. Enjoy affordable, hygienic,
              homemade food — one meal or a subscription plan.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up stagger-2" style={{ opacity: 0 }}>
              <Button asChild size="lg" className="text-base px-8 shadow-lg hover:shadow-xl transition-all">
                <Link to="/providers">
                  Explore Kitchens
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base px-8">
                <Link to="/register">Become a Provider</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y bg-card">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why TiffinConnect?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We make it easy to find, order, and subscribe to the best homemade meals in your area.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <Card key={i} className="group hover:shadow-lg hover:border-primary/20 transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg">Three simple steps to your next home-cooked meal</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: '01', title: 'Browse Kitchens', desc: 'Explore verified local food providers near you.', icon: MapPin },
              { step: '02', title: 'Place Your Order', desc: 'Choose from the menu or subscribe to a meal plan.', icon: UtensilsCrossed },
              { step: '03', title: 'Enjoy Your Meal', desc: 'Fresh homemade food, prepared just for you.', icon: Star },
            ].map((item, i) => (
              <div key={i} className="text-center relative">
                <div className="relative inline-flex mb-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
                    <item.icon className="h-7 w-7" />
                  </div>
                  <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-card border-2 border-primary text-xs font-bold text-primary">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto bg-gradient-to-br from-primary to-orange-600 text-primary-foreground border-0 shadow-2xl overflow-hidden relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
            <CardContent className="relative p-10 md:p-14 text-center">
              <Users className="h-12 w-12 mx-auto mb-6 opacity-90" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Share Your Cooking?</h2>
              <p className="text-lg opacity-90 mb-8 max-w-xl mx-auto">
                Join as a food provider and turn your passion for cooking into a thriving local business.
              </p>
              <Button asChild size="lg" variant="secondary" className="text-base px-8 shadow-lg">
                <Link to="/register">
                  Start Your Kitchen
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
