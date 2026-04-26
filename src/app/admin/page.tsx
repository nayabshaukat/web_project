
"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  ShoppingBag, 
  Users, 
  TrendingUp, 
  DollarSign, 
  Plus, 
  Settings, 
  Package, 
  ArrowUpRight, 
  ArrowDownRight 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell, Line, LineChart, CartesianGrid } from 'recharts';
import { PRODUCTS } from '@/app/lib/db-mock';

const data = [
  { name: 'Jan', total: 4500 },
  { name: 'Feb', total: 5200 },
  { name: 'Mar', total: 4800 },
  { name: 'Apr', total: 6100 },
  { name: 'May', total: 5900 },
  { name: 'Jun', total: 7500 },
];

export default function AdminDashboard() {
  return (
    <div className="container mx-auto px-4 py-12 space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-4xl font-headline font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage your store inventory, orders, and sales metrics.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Button variant="outline" size="lg" className="flex-1 md:flex-none gap-2 rounded-xl">
            <Settings className="w-4 h-4" /> Settings
          </Button>
          <Button size="lg" className="flex-1 md:flex-none gap-2 rounded-xl">
            <Plus className="w-4 h-4" /> Add Product
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">$45,231.89</div>
            <p className="text-xs text-green-500 flex items-center gap-1 mt-1">
              <ArrowUpRight className="w-3 h-3" /> +20.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">+2,350</div>
            <p className="text-xs text-green-500 flex items-center gap-1 mt-1">
              <ArrowUpRight className="w-3 h-3" /> +180.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Orders</CardTitle>
            <ShoppingBag className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">+1,203</div>
            <p className="text-xs text-red-500 flex items-center gap-1 mt-1">
              <ArrowDownRight className="w-3 h-3" /> -4.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Stock Value</CardTitle>
            <Package className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">$12,450</div>
            <p className="text-xs text-muted-foreground mt-1">
              {PRODUCTS.length} active products
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
        <Card className="lg:col-span-4 border-none shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline">Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px] sm:h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="total" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === data.length - 1 ? 'hsl(var(--accent))' : 'hsl(var(--primary))'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 border-none shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline">Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {[
                { user: 'Olivia Martin', amount: '+$1,999.00', status: 'Delivered', initials: 'OM' },
                { user: 'Jackson Lee', amount: '+$39.00', status: 'Pending', initials: 'JL' },
                { user: 'Isabella Nguyen', amount: '+$299.00', status: 'Processing', initials: 'IN' },
                { user: 'William Kim', amount: '+$99.00', status: 'Delivered', initials: 'WK' },
                { user: 'Sofia Davis', amount: '+$39.00', status: 'Delivered', initials: 'SD' },
              ].map((order, i) => (
                <div key={i} className="flex items-center">
                  <div className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center text-xs font-medium">
                    {order.initials}
                  </div>
                  <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">{order.user}</p>
                    <p className="text-xs text-muted-foreground">{order.status}</p>
                  </div>
                  <div className="ml-auto font-medium text-sm">{order.amount}</div>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-6 text-accent">View all orders</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
