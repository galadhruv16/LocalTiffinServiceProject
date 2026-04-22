import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { orderAPI, subscriptionAPI } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import {
  ShoppingCart, CalendarCheck, Package, Loader2, Clock,
  ChefHat, Pause, Play, X, ArrowRight
} from 'lucide-react';

const statusColors = {
  ordered: 'bg-blue-100 text-blue-700',
  preparing: 'bg-amber-100 text-amber-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
  active: 'bg-green-100 text-green-700',
  paused: 'bg-amber-100 text-amber-700',
};

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [ordersRes, subsRes] = await Promise.all([
        orderAPI.getMyOrders(),
        subscriptionAPI.getMy()
      ]);
      setOrders(ordersRes.data);
      setSubscriptions(subsRes.data);
    } catch (err) {
      console.error('Failed to fetch:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubAction = async (id, action) => {
    try {
      if (action === 'pause') await subscriptionAPI.pause(id);
      if (action === 'resume') await subscriptionAPI.resume(id);
      if (action === 'cancel') await subscriptionAPI.cancel(id);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Action failed');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="bg-gradient-to-b from-primary/5 to-transparent py-10">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-1">Welcome, {user?.name}!</h1>
          <p className="text-muted-foreground">Manage your orders and subscriptions</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="p-5 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <Package className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold">{orders.length}</p>
                <p className="text-sm text-muted-foreground">Total Orders</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-600">
                <CalendarCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold">{subscriptions.filter(s => s.status === 'active').length}</p>
                <p className="text-sm text-muted-foreground">Active Subscriptions</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-primary to-orange-500 text-white border-0">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                <ChefHat className="h-6 w-6" />
              </div>
              <div>
                <p className="text-lg font-semibold">Hungry?</p>
                <Link to="/providers" className="text-sm flex items-center gap-1 text-white/90 hover:text-white">
                  Browse Kitchens <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="orders">
          <TabsList>
            <TabsTrigger value="orders">Orders ({orders.length})</TabsTrigger>
            <TabsTrigger value="subscriptions">Subscriptions ({subscriptions.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="mt-6">
            {orders.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <ShoppingCart className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p className="text-lg font-medium">No orders yet</p>
                <Button asChild variant="outline" className="mt-4">
                  <Link to="/providers">Browse Kitchens</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <Card key={order._id}>
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-semibold">{order.providerId?.kitchenName || 'Kitchen'}</h4>
                          <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {new Date(order.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                            })}
                          </p>
                        </div>
                        <Badge className={`${statusColors[order.status]} border-0 capitalize`}>
                          {order.status}
                        </Badge>
                      </div>
                      <Separator className="mb-3" />
                      <div className="space-y-1 mb-3">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex justify-between text-sm">
                            <span>{item.itemName} × {item.quantity}</span>
                            <span className="text-muted-foreground">₹{item.lineTotal}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between font-semibold text-sm">
                        <span>Total</span>
                        <span className="text-primary">₹{order.totalPrice}</span>
                      </div>
                      {order.notes && <p className="text-xs text-muted-foreground mt-2 italic">Note: {order.notes}</p>}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="subscriptions" className="mt-6">
            {subscriptions.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <CalendarCheck className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p className="text-lg font-medium">No subscriptions yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {subscriptions.map((sub) => (
                  <Card key={sub._id}>
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-semibold">{sub.providerId?.kitchenName || 'Kitchen'}</h4>
                          <p className="text-sm text-muted-foreground capitalize">{sub.planType} Plan</p>
                        </div>
                        <Badge className={`${statusColors[sub.status]} border-0 capitalize`}>
                          {sub.status}
                        </Badge>
                      </div>
                      <div className="flex gap-4 text-xs text-muted-foreground mb-3">
                        <span>From: {new Date(sub.startDate).toLocaleDateString()}</span>
                        {sub.endDate && <span>To: {new Date(sub.endDate).toLocaleDateString()}</span>}
                      </div>
                      {sub.selectedMeals?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {sub.selectedMeals.map((meal, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {meal.itemName || 'Meal'}
                            </Badge>
                          ))}
                        </div>
                      )}
                      {(sub.status === 'active' || sub.status === 'paused') && (
                        <div className="flex gap-2 mt-3">
                          {sub.status === 'active' && (
                            <Button size="sm" variant="outline" onClick={() => handleSubAction(sub._id, 'pause')}>
                              <Pause className="h-3 w-3 mr-1" /> Pause
                            </Button>
                          )}
                          {sub.status === 'paused' && (
                            <Button size="sm" variant="outline" onClick={() => handleSubAction(sub._id, 'resume')}>
                              <Play className="h-3 w-3 mr-1" /> Resume
                            </Button>
                          )}
                          <Button size="sm" variant="destructive" onClick={() => handleSubAction(sub._id, 'cancel')}>
                            <X className="h-3 w-3 mr-1" /> Cancel
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
