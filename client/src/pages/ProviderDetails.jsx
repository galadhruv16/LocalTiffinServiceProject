import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { providerAPI, orderAPI, reviewAPI, subscriptionAPI } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import {
  MapPin, Star, ChefHat, Plus, Minus, ShoppingCart, CalendarCheck,
  Loader2, Clock, Leaf, Send, User
} from 'lucide-react';

export default function ProviderDetails() {
  const { providerId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [provider, setProvider] = useState(null);
  const [menu, setMenu] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [orderNotes, setOrderNotes] = useState('');
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState('');

  // Review form
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);

  // Subscription
  const [subPlan, setSubPlan] = useState('weekly');
  const [subDate, setSubDate] = useState('');
  const [subLoading, setSubLoading] = useState(false);
  const [subDialogOpen, setSubDialogOpen] = useState(false);

  useEffect(() => {
    fetchData();
  }, [providerId]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [provRes, menuRes, revRes] = await Promise.all([
        providerAPI.getById(providerId),
        providerAPI.getMenu(providerId),
        providerAPI.getReviews(providerId),
      ]);
      setProvider(provRes.data);
      setMenu(menuRes.data);
      setReviews(revRes.data);
    } catch (err) {
      console.error('Failed to fetch:', err);
    } finally {
      setLoading(false);
    }
  };

  // Cart functions
  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(c => c.menuItemId === item._id);
      if (existing) {
        return prev.map(c => c.menuItemId === item._id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { menuItemId: item._id, itemName: item.itemName, unitPrice: item.price, quantity: 1 }];
    });
  };

  const removeFromCart = (menuItemId) => {
    setCart(prev => {
      const existing = prev.find(c => c.menuItemId === menuItemId);
      if (existing && existing.quantity > 1) {
        return prev.map(c => c.menuItemId === menuItemId ? { ...c, quantity: c.quantity - 1 } : c);
      }
      return prev.filter(c => c.menuItemId !== menuItemId);
    });
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const getCartQty = (menuItemId) => cart.find(c => c.menuItemId === menuItemId)?.quantity || 0;

  // Place order
  const handlePlaceOrder = async () => {
    if (!user) return navigate('/login');
    if (cart.length === 0) return;
    setOrderLoading(true);
    try {
      await orderAPI.place({
        providerId,
        items: cart.map(({ menuItemId, quantity }) => ({ menuItemId, quantity })),
        notes: orderNotes
      });
      setOrderSuccess('Order placed successfully!');
      setCart([]);
      setOrderNotes('');
      setTimeout(() => setOrderSuccess(''), 3000);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to place order');
    } finally {
      setOrderLoading(false);
    }
  };

  // Submit review
  const handleReview = async () => {
    if (!user) return navigate('/login');
    setReviewLoading(true);
    try {
      await reviewAPI.create({ providerId, rating: reviewRating, comment: reviewComment });
      setReviewComment('');
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setReviewLoading(false);
    }
  };

  // Subscribe
  const handleSubscribe = async () => {
    if (!user) return navigate('/login');
    setSubLoading(true);
    try {
      const selectedMeals = menu.filter(m => m.isAvailable).map(m => m._id);
      await subscriptionAPI.create({
        providerId,
        planType: subPlan,
        selectedMeals,
        startDate: subDate || new Date().toISOString().split('T')[0]
      });
      setSubDialogOpen(false);
      alert('Subscription created successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create subscription');
    } finally {
      setSubLoading(false);
    }
  };

  const renderStars = (rating, interactive = false, onSelect = null) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${interactive ? 'cursor-pointer' : ''} ${
          i < rating ? 'text-amber-400 fill-amber-400' : 'text-muted-foreground/30'
        }`}
        onClick={() => interactive && onSelect && onSelect(i + 1)}
      />
    ));
  };

  const typeColors = {
    veg: 'bg-green-100 text-green-700 border-green-200',
    'non-veg': 'bg-red-100 text-red-700 border-red-200',
    vegan: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    other: 'bg-gray-100 text-gray-700 border-gray-200',
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Provider not found</h2>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Provider Header */}
      <div className="bg-gradient-to-br from-primary/80 to-orange-500 text-white">
        <div className="container mx-auto px-4 py-10">
          <div className="flex items-start gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm shrink-0">
              <ChefHat className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-1">{provider.kitchenName}</h1>
              <div className="flex items-center gap-4 text-white/80 text-sm mb-2">
                <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {provider.location}</span>
                {provider.phone && <span className="flex items-center gap-1">📞 {provider.phone}</span>}
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex">{renderStars(provider.averageRating)}</div>
                <span className="font-medium">{provider.averageRating.toFixed(1)}</span>
                <span className="text-white/70">({provider.totalReviews} reviews)</span>
              </div>
              {provider.description && <p className="text-white/80 max-w-2xl">{provider.description}</p>}
              {provider.cuisineTags?.length > 0 && (
                <div className="flex gap-2 mt-3">
                  {provider.cuisineTags.map((tag, i) => (
                    <Badge key={i} className="bg-white/20 text-white border-0 text-xs">{tag}</Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="menu" className="w-full">
              <TabsList className="mb-6">
                <TabsTrigger value="menu">Menu ({menu.length})</TabsTrigger>
                <TabsTrigger value="reviews">Reviews ({reviews.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="menu">
                {menu.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <ChefHat className="h-12 w-12 mx-auto mb-3 opacity-30" />
                    <p>No menu items yet</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {menu.map((item) => (
                      <Card key={item._id} className={`hover:shadow-md transition-shadow ${!item.isAvailable ? 'opacity-50' : ''}`}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-semibold">{item.itemName}</h4>
                                <Badge variant="outline" className={`text-xs ${typeColors[item.type]}`}>
                                  {item.type === 'veg' && <Leaf className="h-2.5 w-2.5 mr-0.5" />}
                                  {item.type}
                                </Badge>
                              </div>
                              {item.description && (
                                <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                              )}
                            </div>
                            <span className="font-bold text-primary text-lg whitespace-nowrap ml-3">₹{item.price}</span>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <Badge variant="secondary" className="text-xs capitalize">
                              <Clock className="h-2.5 w-2.5 mr-1" />{item.category}
                            </Badge>
                            {item.isAvailable && user?.role === 'customer' && (
                              <div className="flex items-center gap-2">
                                {getCartQty(item._id) > 0 ? (
                                  <div className="flex items-center gap-2">
                                    <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => removeFromCart(item._id)}>
                                      <Minus className="h-3 w-3" />
                                    </Button>
                                    <span className="text-sm font-medium w-5 text-center">{getCartQty(item._id)}</span>
                                    <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => addToCart(item)}>
                                      <Plus className="h-3 w-3" />
                                    </Button>
                                  </div>
                                ) : (
                                  <Button size="sm" variant="outline" onClick={() => addToCart(item)} className="text-xs">
                                    <Plus className="h-3 w-3 mr-1" /> Add
                                  </Button>
                                )}
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="reviews">
                {/* Write review */}
                {user?.role === 'customer' && (
                  <Card className="mb-6">
                    <CardContent className="p-5">
                      <h4 className="font-semibold mb-3">Write a Review</h4>
                      <div className="flex items-center gap-1 mb-3">
                        {renderStars(reviewRating, true, setReviewRating)}
                      </div>
                      <Textarea
                        placeholder="Share your experience..."
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        rows={3}
                        className="mb-3"
                      />
                      <Button onClick={handleReview} disabled={reviewLoading} size="sm">
                        {reviewLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Send className="h-4 w-4 mr-2" />}
                        Submit Review
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {reviews.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Star className="h-12 w-12 mx-auto mb-3 opacity-30" />
                    <p>No reviews yet. Be the first!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <Card key={review._id}>
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                              <User className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-sm font-medium">{review.customerId?.name || 'Customer'}</p>
                              <div className="flex items-center gap-1">{renderStars(review.rating)}</div>
                            </div>
                            <span className="text-xs text-muted-foreground ml-auto">
                              {new Date(review.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          {review.comment && <p className="text-sm text-muted-foreground ml-11">{review.comment}</p>}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar — Cart & Subscribe */}
          <div className="space-y-6">
            {/* Cart */}
            {user?.role === 'customer' && (
              <Card className="sticky top-24">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <ShoppingCart className="h-5 w-5 text-primary" />
                    Your Order
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {orderSuccess && (
                    <div className="p-3 rounded-lg bg-green-50 text-green-700 text-sm font-medium mb-3">
                      ✓ {orderSuccess}
                    </div>
                  )}

                  {cart.length === 0 ? (
                    <p className="text-sm text-muted-foreground py-4 text-center">Your cart is empty</p>
                  ) : (
                    <>
                      <div className="space-y-3 mb-4">
                        {cart.map((item) => (
                          <div key={item.menuItemId} className="flex justify-between items-center text-sm">
                            <span className="flex-1">{item.itemName} × {item.quantity}</span>
                            <span className="font-medium">₹{item.unitPrice * item.quantity}</span>
                          </div>
                        ))}
                      </div>
                      <Separator className="mb-3" />
                      <div className="flex justify-between font-semibold mb-4">
                        <span>Total</span>
                        <span className="text-primary">₹{cartTotal}</span>
                      </div>
                      <div className="space-y-3">
                        <Textarea
                          placeholder="Order notes (optional)"
                          value={orderNotes}
                          onChange={(e) => setOrderNotes(e.target.value)}
                          rows={2}
                          className="text-sm"
                        />
                        <Button onClick={handlePlaceOrder} className="w-full shadow-md" disabled={orderLoading}>
                          {orderLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                          Place Order — ₹{cartTotal}
                        </Button>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Subscribe */}
            {user?.role === 'customer' && (
              <Dialog open={subDialogOpen} onOpenChange={setSubDialogOpen}>
                <DialogTrigger asChild>
                  <Card className="cursor-pointer hover:shadow-md transition-shadow group">
                    <CardContent className="p-5 text-center">
                      <CalendarCheck className="h-8 w-8 mx-auto text-primary mb-2 group-hover:scale-110 transition-transform" />
                      <h4 className="font-semibold mb-1">Subscribe to Meal Plan</h4>
                      <p className="text-xs text-muted-foreground">Daily, Weekly, or Monthly</p>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create Meal Subscription</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 pt-2">
                    <div className="space-y-2">
                      <Label>Plan Type</Label>
                      <div className="grid grid-cols-3 gap-2">
                        {['daily', 'weekly', 'monthly'].map((plan) => (
                          <Button
                            key={plan}
                            variant={subPlan === plan ? 'default' : 'outline'}
                            onClick={() => setSubPlan(plan)}
                            className="capitalize"
                          >
                            {plan}
                          </Button>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="startDate">Start Date</Label>
                      <Input
                        id="startDate"
                        type="date"
                        value={subDate}
                        onChange={(e) => setSubDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      All available menu items will be included in the subscription.
                    </p>
                    <Button onClick={handleSubscribe} className="w-full" disabled={subLoading}>
                      {subLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <CalendarCheck className="h-4 w-4 mr-2" />}
                      Start Subscription
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
