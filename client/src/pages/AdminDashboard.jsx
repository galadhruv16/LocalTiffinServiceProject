import { useState, useEffect } from 'react';
import { adminAPI, providerAPI, complaintAPI } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import {
  Users, ChefHat, Package, MessageSquare, ShieldCheck, Loader2,
  CheckCircle, XCircle, UserX, UserCheck, CalendarCheck, AlertTriangle, MapPin
} from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [pendingProviders, setPendingProviders] = useState([]);
  const [users, setUsers] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, pendingRes, usersRes, complaintsRes] = await Promise.all([
        adminAPI.getStats(),
        providerAPI.getPending(),
        adminAPI.getUsers(),
        complaintAPI.getAll()
      ]);
      setStats(statsRes.data);
      setPendingProviders(pendingRes.data);
      setUsers(usersRes.data);
      setComplaints(complaintsRes.data);
    } catch (err) {
      console.error('Failed to fetch:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async (providerId, status) => {
    try {
      await providerAPI.updateApproval(providerId, { approvalStatus: status });
      fetchData();
    } catch (err) {
      alert('Action failed');
    }
  };

  const handleToggleUser = async (userId) => {
    try {
      await adminAPI.toggleUser(userId);
      fetchData();
    } catch (err) {
      alert('Action failed');
    }
  };

  const handleResolveComplaint = async (id) => {
    try {
      await complaintAPI.resolve(id);
      fetchData();
    } catch (err) {
      alert('Action failed');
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
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-muted-foreground">Platform management and monitoring</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
            <Card>
              <CardContent className="p-4 text-center">
                <Users className="h-6 w-6 mx-auto text-blue-500 mb-2" />
                <p className="text-2xl font-bold">{stats.totalUsers}</p>
                <p className="text-xs text-muted-foreground">Total Users</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <ChefHat className="h-6 w-6 mx-auto text-green-500 mb-2" />
                <p className="text-2xl font-bold">{stats.totalProviders}</p>
                <p className="text-xs text-muted-foreground">Providers</p>
              </CardContent>
            </Card>
            <Card className="border-amber-200 bg-amber-50/50">
              <CardContent className="p-4 text-center">
                <AlertTriangle className="h-6 w-6 mx-auto text-amber-500 mb-2" />
                <p className="text-2xl font-bold text-amber-700">{stats.pendingProviders}</p>
                <p className="text-xs text-muted-foreground">Pending Approval</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Package className="h-6 w-6 mx-auto text-indigo-500 mb-2" />
                <p className="text-2xl font-bold">{stats.totalOrders}</p>
                <p className="text-xs text-muted-foreground">Orders</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <CalendarCheck className="h-6 w-6 mx-auto text-teal-500 mb-2" />
                <p className="text-2xl font-bold">{stats.totalSubscriptions}</p>
                <p className="text-xs text-muted-foreground">Subscriptions</p>
              </CardContent>
            </Card>
            <Card className={stats.openComplaints > 0 ? 'border-red-200 bg-red-50/50' : ''}>
              <CardContent className="p-4 text-center">
                <MessageSquare className={`h-6 w-6 mx-auto mb-2 ${stats.openComplaints > 0 ? 'text-red-500' : 'text-gray-400'}`} />
                <p className={`text-2xl font-bold ${stats.openComplaints > 0 ? 'text-red-700' : ''}`}>{stats.openComplaints}</p>
                <p className="text-xs text-muted-foreground">Open Complaints</p>
              </CardContent>
            </Card>
          </div>
        )}

        <Tabs defaultValue="approvals">
          <TabsList>
            <TabsTrigger value="approvals">
              Approvals {pendingProviders.length > 0 && (
                <Badge className="ml-2 bg-amber-500 text-white border-0 text-xs h-5 px-1.5">{pendingProviders.length}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="users">Users ({users.length})</TabsTrigger>
            <TabsTrigger value="complaints">Complaints ({complaints.length})</TabsTrigger>
          </TabsList>

          {/* Approvals Tab */}
          <TabsContent value="approvals" className="mt-6">
            {pendingProviders.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <CheckCircle className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p className="text-lg font-medium">All caught up!</p>
                <p>No pending provider approvals</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingProviders.map((provider) => (
                  <Card key={provider._id}>
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600 shrink-0">
                            <ChefHat className="h-6 w-6" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-lg">{provider.kitchenName}</h4>
                            <p className="text-sm text-muted-foreground flex items-center gap-1 mb-1">
                              <MapPin className="h-3 w-3" /> {provider.location}
                            </p>
                            <p className="text-sm text-muted-foreground">Owner: {provider.userId?.name} ({provider.userId?.email})</p>
                            {provider.description && <p className="text-sm mt-2">{provider.description}</p>}
                            {provider.phone && <p className="text-sm text-muted-foreground mt-1">📞 {provider.phone}</p>}
                          </div>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <Button onClick={() => handleApproval(provider._id, 'approved')} className="shadow-md">
                            <CheckCircle className="h-4 w-4 mr-1" /> Approve
                          </Button>
                          <Button variant="destructive" onClick={() => handleApproval(provider._id, 'rejected')}>
                            <XCircle className="h-4 w-4 mr-1" /> Reject
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="mt-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-3 font-medium text-muted-foreground">Name</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">Email</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">Role</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">Status</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">Joined</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id} className="border-b hover:bg-muted/50 transition-colors">
                      <td className="p-3 font-medium">{u.name}</td>
                      <td className="p-3 text-muted-foreground">{u.email}</td>
                      <td className="p-3">
                        <Badge variant="outline" className="capitalize text-xs">{u.role}</Badge>
                      </td>
                      <td className="p-3">
                        <Badge className={`text-xs border-0 ${u.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {u.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </td>
                      <td className="p-3 text-muted-foreground text-xs">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                      <td className="p-3 text-right">
                        {u.role !== 'admin' && (
                          <Button size="sm" variant={u.isActive ? 'destructive' : 'outline'} onClick={() => handleToggleUser(u._id)}>
                            {u.isActive ? <UserX className="h-3 w-3 mr-1" /> : <UserCheck className="h-3 w-3 mr-1" />}
                            {u.isActive ? 'Deactivate' : 'Activate'}
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          {/* Complaints Tab */}
          <TabsContent value="complaints" className="mt-6">
            {complaints.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p className="text-lg font-medium">No complaints</p>
              </div>
            ) : (
              <div className="space-y-4">
                {complaints.map((complaint) => (
                  <Card key={complaint._id}>
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold">Complaint by {complaint.raisedBy?.name || 'User'}</h4>
                            <Badge className={`text-xs border-0 ${complaint.status === 'resolved' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                              {complaint.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-1">
                            Against: {complaint.againstEntityType} ({complaint.againstEntityId})
                          </p>
                          <p className="text-sm">{complaint.message}</p>
                          <p className="text-xs text-muted-foreground mt-2">
                            {new Date(complaint.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric', month: 'short', year: 'numeric'
                            })}
                          </p>
                        </div>
                        {complaint.status !== 'resolved' && (
                          <Button size="sm" onClick={() => handleResolveComplaint(complaint._id)}>
                            <CheckCircle className="h-3 w-3 mr-1" /> Resolve
                          </Button>
                        )}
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
