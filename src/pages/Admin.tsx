import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, DollarSign, ShoppingCart, TrendingUp, Plus, Users } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const Admin = () => {
  const stats = [
    {
      title: "Total Revenue",
      value: "₹45,231.89",
      change: "+20.1% from last month",
      icon: DollarSign,
      color: "text-success",
    },
    {
      title: "Total Orders",
      value: "2,345",
      change: "+15.3% from last month",
      icon: ShoppingCart,
      color: "text-primary",
    },
    {
      title: "Products",
      value: "456",
      change: "+12 new this month",
      icon: Package,
      color: "text-accent",
    },
    {
      title: "Conversion Rate",
      value: "3.24%",
      change: "+0.5% from last month",
      icon: TrendingUp,
      color: "text-secondary",
    },
  ];

  const recentOrders = [
    { id: "#3421", customer: "John Doe", amount: "₹249.99", status: "Delivered", date: "2025-01-10" },
    { id: "#3422", customer: "Jane Smith", amount: "₹149.99", status: "Shipped", date: "2025-01-10" },
    { id: "#3423", customer: "Bob Johnson", amount: "₹89.99", status: "Processing", date: "2025-01-11" },
    { id: "#3424", customer: "Alice Brown", amount: "₹199.99", status: "Pending", date: "2025-01-11" },
  ];

  const salesData = [
    { name: "Jan", sales: 4000, orders: 240 },
    { name: "Feb", sales: 3000, orders: 198 },
    { name: "Mar", sales: 5000, orders: 310 },
    { name: "Apr", sales: 4500, orders: 280 },
    { name: "May", sales: 6000, orders: 390 },
    { name: "Jun", sales: 5500, orders: 340 },
  ];

  const categoryData = [
    { name: "Electronics", value: 4500 },
    { name: "Fashion", value: 3200 },
    { name: "Home", value: 2800 },
    { name: "Sports", value: 1900 },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 flex-1">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage your e-commerce platform</p>
          </div>
          <Link to="/admin/products">
            <Button className="gradient-primary hover:opacity-90 transition-base">
              <Plus className="mr-2 h-5 w-5" />
              Add Product
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="shadow-soft hover:shadow-soft-md transition-smooth">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Analytics Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Sales Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="sales" stroke="hsl(var(--primary))" strokeWidth={2} />
                  <Line type="monotone" dataKey="orders" stroke="hsl(var(--accent))" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Sales by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="hsl(var(--primary))" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Orders */}
          <Card className="lg:col-span-2 shadow-soft">
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div>
                      <div className="font-semibold">{order.id}</div>
                      <div className="text-sm text-muted-foreground">{order.customer}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{order.amount}</div>
                      <div className={`text-sm ${
                        order.status === "Delivered" ? "text-success" :
                        order.status === "Shipped" ? "text-info" :
                        order.status === "Processing" ? "text-warning" :
                        "text-muted-foreground"
                      }`}>
                        {order.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/admin/orders">
                <Button variant="outline" className="w-full mt-4">
                  View All Orders
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to="/admin/products">
                <Button variant="outline" className="w-full justify-start">
                  <Package className="mr-2 h-5 w-5" />
                  Manage Products
                </Button>
              </Link>
              <Link to="/admin/orders">
                <Button variant="outline" className="w-full justify-start">
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Manage Orders
                </Button>
              </Link>
              <Link to="/admin/coupons">
                <Button variant="outline" className="w-full justify-start">
                  <DollarSign className="mr-2 h-5 w-5" />
                  Manage Coupons
                </Button>
              </Link>
              <Button variant="outline" className="w-full justify-start">
                <TrendingUp className="mr-2 h-5 w-5" />
                Analytics
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Admin;
