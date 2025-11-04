import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Trash2, Plus, Tag } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Coupon {
  id: string;
  code: string;
  discount: number;
  type: "percentage" | "fixed";
  active: boolean;
  userLimit: number | "unlimited";
  validFrom: string;
  validTo: string;
}

const AdminCoupons = () => {
  const { toast } = useToast();
  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem("coupons");
    return saved ? JSON.parse(saved) : [];
  });
  const [newCode, setNewCode] = useState("");
  const [newDiscount, setNewDiscount] = useState("");
  const [newType, setNewType] = useState<"percentage" | "fixed">("percentage");
  const [userLimit, setUserLimit] = useState<string>("unlimited");
  const [validFrom, setValidFrom] = useState("");
  const [validTo, setValidTo] = useState("");

  useEffect(() => {
    localStorage.setItem("coupons", JSON.stringify(coupons));
  }, [coupons]);

  const addCoupon = () => {
    if (!newCode || !newDiscount || !validFrom || !validTo) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    const coupon: Coupon = {
      id: Math.random().toString(36).substr(2, 9),
      code: newCode.toUpperCase(),
      discount: parseFloat(newDiscount),
      type: newType,
      active: true,
      userLimit: userLimit === "unlimited" ? "unlimited" : parseInt(userLimit),
      validFrom,
      validTo,
    };

    setCoupons([...coupons, coupon]);
    setNewCode("");
    setNewDiscount("");
    setUserLimit("unlimited");
    setValidFrom("");
    setValidTo("");
    toast({
      title: "Success",
      description: "Coupon created successfully",
    });
  };

  const deleteCoupon = (id: string) => {
    setCoupons(coupons.filter(c => c.id !== id));
    toast({
      title: "Success",
      description: "Coupon deleted",
    });
  };

  const toggleCoupon = (id: string) => {
    setCoupons(coupons.map(c =>
      c.id === id ? { ...c, active: !c.active } : c
    ));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 flex-1">
        <h1 className="text-3xl font-bold mb-8">Manage Coupons</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Create Coupon */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Create New Coupon
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="code">Coupon Code</Label>
                <Input
                  id="code"
                  placeholder="SAVE10"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value.toUpperCase())}
                />
              </div>
              <div>
                <Label htmlFor="discount">Discount Value</Label>
                <Input
                  id="discount"
                  type="number"
                  placeholder="10"
                  value={newDiscount}
                  onChange={(e) => setNewDiscount(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="type">Discount Type</Label>
                <select
                  id="type"
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as "percentage" | "fixed")}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background"
                >
                  <option value="percentage">Percentage (%)</option>
                  <option value="fixed">Fixed Amount ($)</option>
                </select>
              </div>
              <div>
                <Label htmlFor="userLimit">User Limit</Label>
                <Input
                  id="userLimit"
                  placeholder="unlimited or number"
                  value={userLimit}
                  onChange={(e) => setUserLimit(e.target.value)}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Type "unlimited" or a number
                </p>
              </div>
              <div>
                <Label htmlFor="validFrom">Valid From</Label>
                <Input
                  id="validFrom"
                  type="date"
                  value={validFrom}
                  onChange={(e) => setValidFrom(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="validTo">Valid To</Label>
                <Input
                  id="validTo"
                  type="date"
                  value={validTo}
                  onChange={(e) => setValidTo(e.target.value)}
                />
              </div>
              <Button onClick={addCoupon} className="w-full">
                Create Coupon
              </Button>
            </CardContent>
          </Card>

          {/* Existing Coupons */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold">Active Coupons ({coupons.length})</h2>
            
            {coupons.length === 0 ? (
              <Card>
                <CardContent className="py-16 text-center">
                  <Tag className="h-24 w-24 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No coupons yet</h3>
                  <p className="text-muted-foreground">Create your first coupon to get started</p>
                </CardContent>
              </Card>
            ) : (
              coupons.map((coupon) => (
                <Card key={coupon.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold font-mono">{coupon.code}</h3>
                          <Badge variant={coupon.active ? "default" : "secondary"}>
                            {coupon.active ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground mb-2">
                          {coupon.type === "percentage"
                            ? `${coupon.discount}% off`
                            : `$${coupon.discount} off`}
                        </p>
                        <div className="text-sm text-muted-foreground space-y-1">
                          <p>User Limit: {coupon.userLimit === "unlimited" ? "Unlimited" : coupon.userLimit}</p>
                          <p>Valid: {formatDate(coupon.validFrom)} - {formatDate(coupon.validTo)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant={coupon.active ? "outline" : "default"}
                          onClick={() => toggleCoupon(coupon.id)}
                          size="sm"
                        >
                          {coupon.active ? "Deactivate" : "Activate"}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => deleteCoupon(coupon.id)}
                        >
                          <Trash2 className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AdminCoupons;
