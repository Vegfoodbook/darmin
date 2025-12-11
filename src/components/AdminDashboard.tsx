import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Package, Users, Settings, LogOut, Clock, CheckCircle, 
  XCircle, Truck, Phone, Search, RefreshCw, Plus, Edit, Trash2,
  ShoppingBag
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface Order {
  id: string;
  full_name: string;
  phone: string;
  address: string;
  area: string;
  landmark?: string;
  order_details: string;
  payment_method: string;
  transaction_id?: string;
  payer_name?: string;
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
  total_charges: number;
  rider_phone?: string;
  category?: string;
  prescription_url?: string;
  created_at: string;
}

interface Category {
  id: string;
  name: string;
  name_hi?: string;
  name_ur?: string;
  icon: string;
  is_active: boolean;
  requires_prescription: boolean;
  requires_terms: boolean;
}

type Tab = 'orders' | 'categories';

const AdminDashboard: React.FC = () => {
  const { logout, user } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [riderPhone, setRiderPhone] = useState('');
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    name_hi: '',
    name_ur: '',
    icon: '📦',
    requires_prescription: false,
    requires_terms: false,
  });

  useEffect(() => {
    fetchOrders();
    fetchCategories();

    const channel = supabase
      .channel('admin-orders')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders' },
        () => fetchOrders()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchOrders = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setOrders(data || []);
    } catch (err) {
      console.error('Error fetching orders:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('created_at', { ascending: true });
      
      if (error) throw error;
      setCategories(data || []);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const updateOrderStatus = async (orderId: string, status: string, riderPhone?: string) => {
    try {
      const updateData: any = { status };
      if (riderPhone) {
        updateData.rider_phone = riderPhone;
      }

      const { error } = await supabase
        .from('orders')
        .update(updateData)
        .eq('id', orderId);
      
      if (error) throw error;
      
      toast({
        title: 'Success',
        description: `Order status updated to ${status}`,
      });
      setSelectedOrder(null);
      setRiderPhone('');
    } catch (err) {
      console.error('Error updating order:', err);
      toast({
        title: 'Error',
        description: 'Failed to update order',
        variant: 'destructive',
      });
    }
  };

  const handleCategorySubmit = async () => {
    try {
      if (editingCategory) {
        const { error } = await supabase
          .from('categories')
          .update({
            name: categoryForm.name,
            name_hi: categoryForm.name_hi,
            name_ur: categoryForm.name_ur,
            icon: categoryForm.icon,
            requires_prescription: categoryForm.requires_prescription,
            requires_terms: categoryForm.requires_terms,
          })
          .eq('id', editingCategory.id);
        
        if (error) throw error;
        toast({ title: 'Category updated' });
      } else {
        const { error } = await supabase
          .from('categories')
          .insert({
            name: categoryForm.name,
            name_hi: categoryForm.name_hi,
            name_ur: categoryForm.name_ur,
            icon: categoryForm.icon,
            requires_prescription: categoryForm.requires_prescription,
            requires_terms: categoryForm.requires_terms,
          });
        
        if (error) throw error;
        toast({ title: 'Category added' });
      }
      
      setShowCategoryForm(false);
      setEditingCategory(null);
      setCategoryForm({ name: '', name_hi: '', name_ur: '', icon: '📦', requires_prescription: false, requires_terms: false });
      fetchCategories();
    } catch (err) {
      console.error('Error saving category:', err);
      toast({ title: 'Error', description: 'Failed to save category', variant: 'destructive' });
    }
  };

  const deleteCategory = async (id: string) => {
    if (!confirm('Are you sure you want to delete this category?')) return;
    
    try {
      const { error } = await supabase
        .from('categories')
        .update({ is_active: false })
        .eq('id', id);
      
      if (error) throw error;
      toast({ title: 'Category deleted' });
      fetchCategories();
    } catch (err) {
      console.error('Error deleting category:', err);
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.phone.includes(searchQuery) ||
      order.order_details.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-app-yellow/10 text-app-yellow border-app-yellow';
      case 'confirmed': return 'bg-primary/10 text-primary border-primary';
      case 'delivered': return 'bg-secondary/10 text-secondary border-secondary';
      case 'cancelled': return 'bg-destructive/10 text-destructive border-destructive';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-muted">
      {/* Header */}
      <div className="bg-gradient-primary p-6 pt-10 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-primary-foreground">Admin Dashboard</h1>
            <p className="text-sm text-primary-foreground/80">{user?.email}</p>
          </div>
          <Button onClick={logout} variant="ghost" size="icon" className="text-primary-foreground">
            <LogOut className="w-5 h-5" />
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mt-4">
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-2 rounded-xl font-medium text-sm transition-all ${
              activeTab === 'orders' 
                ? 'bg-card text-foreground' 
                : 'bg-card/20 text-primary-foreground'
            }`}
          >
            <Package className="w-4 h-4 inline mr-1" />
            Orders
          </button>
          <button
            onClick={() => setActiveTab('categories')}
            className={`flex-1 py-2 rounded-xl font-medium text-sm transition-all ${
              activeTab === 'categories' 
                ? 'bg-card text-foreground' 
                : 'bg-card/20 text-primary-foreground'
            }`}
          >
            <ShoppingBag className="w-4 h-4 inline mr-1" />
            Categories
          </button>
        </div>
      </div>

      {activeTab === 'orders' && (
        <div className="p-4 space-y-4">
          {/* Search & Filter */}
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button onClick={fetchOrders} variant="outline" size="icon">
              <RefreshCw className="w-4 h-4" />
            </Button>
          </div>

          {/* Status Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {['all', 'pending', 'confirmed', 'delivered', 'cancelled'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  statusFilter === status 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-card text-muted-foreground'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>

          {/* Orders List */}
          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
            </div>
          ) : (
            <div className="space-y-3">
              {filteredOrders.map((order) => (
                <div key={order.id} className="bg-card rounded-xl p-4 shadow-app">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">{order.full_name}</h3>
                      <p className="text-sm text-muted-foreground">{order.phone}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(order.created_at).toLocaleString('en-IN')}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="bg-muted rounded-lg p-3 mb-3">
                    <p className="text-sm">{order.order_details}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      📍 {order.address}, {order.area}
                      {order.landmark && ` (${order.landmark})`}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-sm mb-3">
                    <span>{order.payment_method === 'cod' ? 'COD' : 'Prepaid'}</span>
                    {order.transaction_id && (
                      <span className="text-xs text-secondary">
                        TXN: {order.transaction_id} ({order.payer_name || 'N/A'})
                      </span>
                    )}
                    <span className="font-semibold text-primary">₹{order.total_charges}</span>
                  </div>

                  {order.prescription_url && (
                    <a 
                      href={order.prescription_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-sm text-secondary underline mb-3"
                    >
                      View Prescription
                    </a>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2 flex-wrap">
                    {order.status === 'pending' && (
                      <>
                        <Button 
                          size="sm" 
                          onClick={() => setSelectedOrder(order)}
                          className="bg-primary"
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Confirm
                        </Button>
                        <Button 
                          size="sm" 
                          variant="destructive"
                          onClick={() => updateOrderStatus(order.id, 'cancelled')}
                        >
                          <XCircle className="w-4 h-4 mr-1" />
                          Cancel
                        </Button>
                      </>
                    )}
                    {order.status === 'confirmed' && (
                      <Button 
                        size="sm" 
                        className="bg-secondary"
                        onClick={() => updateOrderStatus(order.id, 'delivered')}
                      >
                        <Truck className="w-4 h-4 mr-1" />
                        Mark Delivered
                      </Button>
                    )}
                    {order.rider_phone && (
                      <span className="text-xs flex items-center gap-1 text-muted-foreground">
                        <Phone className="w-3 h-3" />
                        Rider: {order.rider_phone}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'categories' && (
        <div className="p-4 space-y-4">
          <Button onClick={() => setShowCategoryForm(true)} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Category
          </Button>

          <div className="space-y-3">
            {categories.filter(c => c.is_active).map((category) => (
              <div key={category.id} className="bg-card rounded-xl p-4 shadow-app flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{category.icon}</span>
                  <div>
                    <h3 className="font-semibold">{category.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {category.name_hi} / {category.name_ur}
                    </p>
                    {category.requires_prescription && (
                      <span className="text-xs bg-app-yellow/10 text-app-yellow px-2 py-0.5 rounded mt-1 inline-block">
                        Prescription Required
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button 
                    size="icon" 
                    variant="ghost"
                    onClick={() => {
                      setEditingCategory(category);
                      setCategoryForm({
                        name: category.name,
                        name_hi: category.name_hi || '',
                        name_ur: category.name_ur || '',
                        icon: category.icon,
                        requires_prescription: category.requires_prescription,
                        requires_terms: category.requires_terms,
                      });
                      setShowCategoryForm(true);
                    }}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => deleteCategory(category.id)}>
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Confirm Order Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-sm p-4">
          <div className="bg-card rounded-2xl p-6 w-full max-w-md">
            <h3 className="font-semibold text-lg mb-4">Confirm Order</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Add rider phone number for order tracking (optional):
            </p>
            <Input
              type="tel"
              placeholder="Rider phone number"
              value={riderPhone}
              onChange={(e) => setRiderPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              className="mb-4"
            />
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => {
                  setSelectedOrder(null);
                  setRiderPhone('');
                }}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-primary"
                onClick={() => updateOrderStatus(selectedOrder.id, 'confirmed', riderPhone || undefined)}
              >
                Confirm Order
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Category Form Modal */}
      {showCategoryForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-sm p-4">
          <div className="bg-card rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h3 className="font-semibold text-lg mb-4">
              {editingCategory ? 'Edit Category' : 'Add Category'}
            </h3>
            <div className="space-y-4">
              <Input
                placeholder="Name (English)"
                value={categoryForm.name}
                onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
              />
              <Input
                placeholder="Name (Hindi)"
                value={categoryForm.name_hi}
                onChange={(e) => setCategoryForm({ ...categoryForm, name_hi: e.target.value })}
              />
              <Input
                placeholder="Name (Urdu)"
                value={categoryForm.name_ur}
                onChange={(e) => setCategoryForm({ ...categoryForm, name_ur: e.target.value })}
              />
              <Input
                placeholder="Icon (emoji)"
                value={categoryForm.icon}
                onChange={(e) => setCategoryForm({ ...categoryForm, icon: e.target.value })}
              />
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={categoryForm.requires_prescription}
                  onChange={(e) => setCategoryForm({ ...categoryForm, requires_prescription: e.target.checked })}
                />
                <span className="text-sm">Requires Prescription</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={categoryForm.requires_terms}
                  onChange={(e) => setCategoryForm({ ...categoryForm, requires_terms: e.target.checked })}
                />
                <span className="text-sm">Show Terms Modal</span>
              </label>
            </div>
            <div className="flex gap-2 mt-6">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => {
                  setShowCategoryForm(false);
                  setEditingCategory(null);
                  setCategoryForm({ name: '', name_hi: '', name_ur: '', icon: '📦', requires_prescription: false, requires_terms: false });
                }}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1 bg-primary"
                onClick={handleCategorySubmit}
              >
                Save
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
