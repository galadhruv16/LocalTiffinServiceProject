import { UtensilsCrossed, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <UtensilsCrossed className="h-4 w-4" />
              </div>
              <span className="font-bold text-lg">TiffinConnect</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Connecting your neighborhood with homemade goodness. Fresh, healthy, and affordable meals at your doorstep.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link to="/providers" className="text-sm text-muted-foreground hover:text-primary transition-colors">Browse Kitchens</Link>
              <Link to="/register" className="text-sm text-muted-foreground hover:text-primary transition-colors">Become a Provider</Link>
              <Link to="/login" className="text-sm text-muted-foreground hover:text-primary transition-colors">Sign In</Link>
            </div>
          </div>

          {/* For Providers */}
          <div>
            <h4 className="font-semibold text-sm mb-3">For Providers</h4>
            <div className="flex flex-col gap-2">
              <Link to="/register" className="text-sm text-muted-foreground hover:text-primary transition-colors">Register Kitchen</Link>
              <Link to="/provider/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">Provider Dashboard</Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Support</h4>
            <div className="flex flex-col gap-2">
              <span className="text-sm text-muted-foreground">help@tiffinconnect.local</span>
              <span className="text-sm text-muted-foreground">+91 98765 43210</span>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-6 text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
            Made with <Heart className="h-3.5 w-3.5 text-destructive fill-destructive" /> for local communities
          </p>
        </div>
      </div>
    </footer>
  );
}
