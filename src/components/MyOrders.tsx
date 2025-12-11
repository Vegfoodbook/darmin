import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Package, Clock, CheckCircle, XCircle, Truck, Phone, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Order {
  id: string;
  order_details: string;
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
  created_at: string;
  area: string;
  total_charges: number;
  payment_method: string;
  rider_phone?: string;
  category?: string;
}

interface MyOrdersProps {
  onBack?: () => void;
}

const MyOrders: React.FC<MyOrdersProps> = ({ onBack }) => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      fetchOrders();
      
      // Subscribe to realtime updates
      const channel = supabase
        .channel('my-orders')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'orders',
            filter: `user_id=eq.${user.id}`
          },
          () => {
            fetchOrders();
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [user?.id]);

  const fetchOrders = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setOrders(data || []);
    } catch (err) {
      console.error('Error fetching orders:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-app-yellow" />;
      case 'confirmed':
        return <Truck className="w-5 h-5 text-primary" />;
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-secondary" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-destructive" />;
      default:
        return <Package className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Pending';
      case 'confirmed':
        return 'Confirmed';
      case 'delivered':
        return 'Delivered';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-app-yellow/10 text-app-yellow';
      case 'confirmed':
        return 'bg-primary/10 text-primary';
      case 'delivered':
        return 'bg-secondary/10 text-secondary';
      case 'cancelled':
        return 'bg-destructive/10 text-destructive';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-muted pb-24 safe-top">
      {/* Header */}
      <div className="bg-gradient-primary p-6 pt-10 pb-8 rounded-b-3xl">
        <div className="flex items-center gap-4">
          {onBack && (
            <button onClick={onBack} className="p-2 -ml-2 rounded-full bg-white/20">
              <ArrowLeft className="w-6 h-6 text-primary-foreground" />
            </button>
          )}
          <div className="flex items-center gap-2">
            <Package className="w-6 h-6 text-primary-foreground" />
            <h1 className="text-xl font-bold text-primary-foreground">Track Orders</h1>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 -mt-4 space-y-4">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-card rounded-2xl shadow-app p-8 text-center">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold text-lg mb-2">No Orders Yet</h3>
            <p className="text-sm text-muted-foreground">Your orders will appear here</p>
          </div>
        ) : (
          orders.map((order, index) => (
            <div 
              key={order.id} 
              className="bg-card rounded-2xl shadow-app p-4 animate-fade-in-up opacity-0"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-xs text-muted-foreground">
                    {new Date(order.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    ID: {order.id.slice(0, 8)}...
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(order.status)}`}>
                  {getStatusIcon(order.status)}
                  {getStatusText(order.status)}
                </span>
              </div>

              <div className="bg-muted rounded-xl p-3 mb-3">
                <p className="text-sm line-clamp-2">{order.order_details}</p>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-4">
                  <span className="text-muted-foreground">{order.area}</span>
                  {order.category && (
                    <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                      {order.category}
                    </span>
                  )}
                </div>
                <span className="font-semibold text-primary">₹{order.total_charges || 0}</span>
              </div>

              {order.status === 'confirmed' && order.rider_phone && (
                <div className="mt-3 pt-3 border-t border-border">
                  <a 
                    href={`tel:${order.rider_phone}`}
                    className="flex items-center justify-center gap-2 w-full p-3 bg-secondary/10 text-secondary rounded-xl font-medium"
                  >
                    <Phone className="w-4 h-4" />
                    Call Rider: {order.rider_phone}
                  </a>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyOrders;
