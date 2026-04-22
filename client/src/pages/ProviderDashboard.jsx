import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { menuAPI, orderAPI, subscriptionAPI, providerAPI } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import {
  ChefHat, Package, CalendarCheck, IndianRupee, Loader2,
  Plus, Pencil, Trash2, Clock, Leaf, CheckCircle, XCircle, AlertCircle
} from 'lucide-react';

const statusColors = {
  ordered: 'bg-blue-100 text-blue-700',
  preparing: 'bg-amber-100 text-amber-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

const typeColors = {
  veg: 'bg-green-100 text-green-700',
  'non-veg': 'bg-red-100 text-red-700',
  vegan: 'bg-emerald-100 text-emerald-700',
  other: 'bg-gray-100 text-gray-700',
};

export default function ProviderDashboard() {
  const { user, providerProfile } = useAuth();
  const [menu, setMenu] = useState([]);
  const [orders, setOrders] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [menuDialogOpen, setMenuDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [menuForm, setMenuForm] = useState({
    itemName: '', description: '', price: '', category: 'lunch', type: 'veg', isAvailable: true
  });

  useEffect(() => {
    if (providerProfile) fetchData();
  }, [providerProfile]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [menuRes, ordersRes, subsRes] = await Promise.all([
        providerAPI.getMenu(providerProfile._id),
        orderAPI.getProviderOrders(),
        subscriptionAPI.getProviderSubs()
      ]);
      setMenu(menuRes.data);
      setOrders(ordersRes.data);
      setSubscriptions(subsRes.data);
    } catch (err) {
      console.error('Failed to fetch:', err);
    } finally {
      setLoading(false);
    }
  };

  // Menu CRUD
  const openAddMenu = () => {
    setEditingItem(null);
    setMenuForm({ itemName: '', description: '', price: '', category: 'lunch', type: 'veg', isAvailable: true });
    setMenuDialogOpen(true);
  };

  const openEditMenu = (item) => {
    setEditingItem(item);
    setMenuForm({
      itemName: item.itemName, description: item.description || '',
      price: item.price.toString(), category: item.category, type: item.type,
      isAvailable: item.isAvailable
    });
    setMenuDialogOpen(true);
  };

  const handleSaveMenu = async () => {
    try {
      const data = { ...menuForm, price: parseFloat(menuForm.price) };
      if (editingItem) {
        await menuAPI.update(editingItem._id, data);
      } else {
        await menuAPI.create(data);
      }
      setMenuDialogOpen(false);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save');
    }
  };

  const handleDeleteMenu = async (id) => {
    if (!confirm('Delete this menu item?')) return;
    try {
      await menuAPI.delete(id);
      fetchData();
    } catch (err) {
      alert('Failed to delete');
    }
  };

  // Order status update
  const handleUpdateOrder = async (orderId, status) => {
    try {
      await orderAPI.updateStatus(orderId, { status });
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update');
    }
  };

  // Earnings
  const totalEarnings = orders
    .filter(o => o.status === 'delivered')
    .reduce((sum, o) => sum + o.totalPrice, 0);

  if (!providerProfile) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <AlertCircle className="h-16 w-16 text-amber-500 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Provider Profile Not Found</h2>
        <p className="text-muted-foreground">Your provider profile may still be pending approval.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary/5 to-transparent py-10">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <ChefHat className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">{providerProfile.kitchenName}</h1>
              <div className="flex items-center gap-2">
                <Badge className={providerProfile.approvalStatus === 'approved' ? 'bg-green-100 text-green-700 border-0' : 'bg-amber-100 text-amber-700 border-0'}>
                  {providerProfile.approvalStatus}
                </Badge>
                <span className="text-sm text-muted-foreground">{providerProfile.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-5 flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <Package className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">{orders.length}</p>
                <p className="text-xs text-muted-foreground">Total Orders</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5 flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">{orders.filter(o => o.status === 'ordered' || o.status === 'preparing').length}</p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5 flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-600">
                <CalendarCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">{subscriptions.filter(s => s.status === 'active').length}</p>
                <p className="text-xs text-muted-foreground">Active Subs</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-primary to-orange-500 text-white border-0">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20">
                <IndianRupee className="h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold">₹{totalEarnings}</p>
                <p className="text-xs text-white/80">Total Earnings</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="orders">
          <TabsList>
            <TabsTrigger value="orders">Orders ({orders.length})</TabsTrigger>
            <TabsTrigger value="menu">Menu ({menu.length})</TabsTrigger>
            <TabsTrigger value="subscriptions">Subscriptions ({subscriptions.length})</TabsTrigger>
          </TabsList>

          {/* Orders Tab */}
          <TabsContent value="orders" className="mt-6">
            {orders.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <Package className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>No orders yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <Card key={order._id}>
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-semibold">{order.customerId?.name || 'Customer'}</h4>
                          <p className="text-xs text-muted-foreground">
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
                            <span>₹{item.lineTotal}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-primary">Total: ₹{order.totalPrice}</span>
                        <div className="flex gap-2">
                          {order.status === 'ordered' && (
                            <>
                              <Button size="sm" onClick={() => handleUpdateOrder(order._id, 'preparing')}>
                                <Clock className="h-3 w-3 mr-1" /> Prepare
                              </Button>
                              <Button size="sm" variant="destructive" onClick={() => handleUpdateOrder(order._id, 'cancelled')}>
                                <XCircle className="h-3 w-3 mr-1" /> Cancel
                              </Button>
                            </>
                          )}
                          {order.status === 'preparing' && (
                            <Button size="sm" onClick={() => handleUpdateOrder(order._id, 'delivered')}>
                              <CheckCircle className="h-3 w-3 mr-1" /> Delivered
                            </Button>
                          )}
                        </div>
                      </div>
                      {order.notes && <p className="text-xs text-muted-foreground mt-2 italic">Note: {order.notes}</p>}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Menu Tab */}
          <TabsContent value="menu" className="mt-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Your Menu</h3>
              <Dialog open={menuDialogOpen} onOpenChange={setMenuDialogOpen}>
                <DialogTrigger asChild>
                  <Button onClick={openAddMenu} className="shadow-md">
                    <Plus className="h-4 w-4 mr-2" /> Add Item
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{editingItem ? 'Edit Menu Item' : 'Add Menu Item'}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 pt-2">
                    <div className="space-y-2">
                      <Label>Item Name</Label>
                      <Input value={menuForm.itemName} onChange={(e) => setMenuForm(f => ({ ...f, itemName: e.target.value }))} placeholder="e.g., Veg Thali" />
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Textarea value={menuForm.description} onChange={(e) => setMenuForm(f => ({ ...f, description: e.target.value }))} placeholder="e.g., 2 sabzi, roti, rice, dal" rows={2} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Price (₹)</Label>
                        <Input type="number" value={menuForm.price} onChange={(e) => setMenuForm(f => ({ ...f, price: e.target.value }))} min="0" />
                      </div>
                      <div className="space-y-2">
                        <Label>Category</Label>
                        <select className="w-full border rounded-md px-3 py-2 text-sm bg-background" value={menuForm.category} onChange={(e) => setMenuForm(f => ({ ...f, category: e.target.value }))}>
                          <option value="breakfast">Breakfast</option>
                          <option value="lunch">Lunch</option>
                          <option value="dinner">Dinner</option>
                          <option value="snack">Snack</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Type</Label>
                        <select className="w-full border rounded-md px-3 py-2 text-sm bg-background" value={menuForm.type} onChange={(e) => setMenuForm(f => ({ ...f, type: e.target.value }))}>
                          <option value="veg">Veg</option>
                          <option value="non-veg">Non-Veg</option>
                          <option value="vegan">Vegan</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label>Available</Label>
                        <div className="flex items-center gap-2 mt-1">
                          <input type="checkbox" checked={menuForm.isAvailable} onChange={(e) => setMenuForm(f => ({ ...f, isAvailable: e.target.checked }))} className="h-4 w-4" />
                          <span className="text-sm">Currently Available</span>
                        </div>
                      </div>
                    </div>
                    <Button onClick={handleSaveMenu} className="w-full">
                      {editingItem ? 'Update Item' : 'Add Item'}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {menu.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <ChefHat className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>No menu items. Add your first dish!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {menu.map((item) => (
                  <Card key={item._id} className={!item.isAvailable ? 'opacity-50' : ''}>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold flex items-center gap-2">
                            {item.itemName}
                            <Badge variant="outline" className={`text-xs ${typeColors[item.type]}`}>
                              {item.type === 'veg' && <Leaf className="h-2.5 w-2.5 mr-0.5" />}
                              {item.type}
                            </Badge>
                          </h4>
                          {item.description && <p className="text-sm text-muted-foreground mt-1">{item.description}</p>}
                        </div>
                        <span className="font-bold text-primary text-lg">₹{item.price}</span>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <Badge variant="secondary" className="text-xs capitalize">
                          <Clock className="h-2.5 w-2.5 mr-1" />{item.category}
                        </Badge>
                        <div className="flex gap-1.5">
                          <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => openEditMenu(item)}>
                            <Pencil className="h-3.5 w-3.5" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive" onClick={() => handleDeleteMenu(item._id)}>
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Subscriptions Tab */}
          <TabsContent value="subscriptions" className="mt-6">
            {subscriptions.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <CalendarCheck className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>No subscriptions yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {subscriptions.map((sub) => (
                  <Card key={sub._id}>
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold">{sub.customerId?.name || 'Customer'}</h4>
                          <p className="text-sm text-muted-foreground capitalize">{sub.planType} Plan</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(sub.startDate).toLocaleDateString()} — {sub.endDate ? new Date(sub.endDate).toLocaleDateString() : 'Ongoing'}
                          </p>
                        </div>
                        <Badge className={`capitalize border-0 ${sub.status === 'active' ? 'bg-green-100 text-green-700' : sub.status === 'paused' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-600'}`}>
                          {sub.status}
                        </Badge>
                      </div>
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
