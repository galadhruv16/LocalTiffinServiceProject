import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { providerAPI } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, MapPin, Star, ChefHat, Loader2, Filter } from 'lucide-react';

export default function Providers() {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('');

  useEffect(() => {
    fetchProviders();
  }, []);

  const fetchProviders = async (params = {}) => {
    setLoading(true);
    try {
      const res = await providerAPI.getAll(params);
      setProviders(res.data);
    } catch (err) {
      console.error('Failed to fetch providers:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    const params = {};
    if (search) params.search = search;
    if (locationFilter) params.location = locationFilter;
    fetchProviders(params);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3.5 w-3.5 ${i < Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-muted-foreground/30'}`}
      />
    ));
  };

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Browse Kitchens</h1>
          <p className="text-muted-foreground text-lg mb-8">Discover home-cooked meals from verified local providers</p>

          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-2xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by kitchen name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={handleKeyDown}
                className="pl-10"
              />
            </div>
            <div className="relative flex-1 sm:max-w-[200px]">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Location..."
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                onKeyDown={handleKeyDown}
                className="pl-10"
              />
            </div>
            <Button onClick={handleSearch} className="shadow-md">
              <Filter className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : providers.length === 0 ? (
          <div className="text-center py-20">
            <ChefHat className="h-16 w-16 mx-auto text-muted-foreground/30 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No kitchens found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {providers.map((provider) => (
              <Link key={provider._id} to={`/providers/${provider._id}`}>
                <Card className="group h-full hover:shadow-lg hover:border-primary/20 transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                  <CardContent className="p-0">
                    {/* Card Header with gradient */}
                    <div className="h-32 bg-gradient-to-br from-primary/80 to-orange-500 rounded-t-xl relative overflow-hidden">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.2),transparent)]" />
                      <div className="absolute bottom-4 left-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm text-white">
                          <ChefHat className="h-6 w-6" />
                        </div>
                      </div>
                      {provider.isAvailable ? (
                        <Badge className="absolute top-3 right-3 bg-green-500/90 text-white border-0 text-xs">
                          Open
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="absolute top-3 right-3 text-xs">
                          Closed
                        </Badge>
                      )}
                    </div>

                    {/* Card Body */}
                    <div className="p-5">
                      <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                        {provider.kitchenName}
                      </h3>

                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-3">
                        <MapPin className="h-3.5 w-3.5" />
                        {provider.location}
                      </div>

                      {provider.description && (
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {provider.description}
                        </p>
                      )}

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <div className="flex">{renderStars(provider.averageRating)}</div>
                          <span className="text-sm font-medium">{provider.averageRating.toFixed(1)}</span>
                          <span className="text-xs text-muted-foreground">({provider.totalReviews})</span>
                        </div>

                        {provider.cuisineTags?.length > 0 && (
                          <div className="flex gap-1">
                            {provider.cuisineTags.slice(0, 2).map((tag, i) => (
                              <Badge key={i} variant="outline" className="text-xs">{tag}</Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
