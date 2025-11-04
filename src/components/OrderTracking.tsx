import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, Truck, CheckCircle2, Clock } from "lucide-react";

interface OrderTrackingProps {
  status: "pending" | "processing" | "shipped" | "delivered";
  orderDate: string;
  estimatedDelivery?: string;
}

const OrderTracking = ({ status, orderDate, estimatedDelivery }: OrderTrackingProps) => {
  const steps = [
    {
      id: "pending",
      label: "Order Placed",
      icon: Clock,
      description: "Your order has been received",
    },
    {
      id: "processing",
      label: "Processing",
      icon: Package,
      description: "We're preparing your items",
    },
    {
      id: "shipped",
      label: "Shipped",
      icon: Truck,
      description: "Your order is on the way",
    },
    {
      id: "delivered",
      label: "Delivered",
      icon: CheckCircle2,
      description: "Order completed",
    },
  ];

  const statusIndex = steps.findIndex((step) => step.id === status);

  return (
    <Card className="p-6 shadow-soft">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold">Order Tracking</h3>
          <Badge
            variant={
              status === "delivered"
                ? "default"
                : status === "shipped"
                ? "secondary"
                : "outline"
            }
            className={
              status === "delivered"
                ? "bg-success"
                : status === "shipped"
                ? "bg-info"
                : ""
            }
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Badge>
        </div>
        <div className="text-sm text-muted-foreground">
          <p>Order Date: {new Date(orderDate).toLocaleDateString()}</p>
          {estimatedDelivery && status !== "delivered" && (
            <p>Estimated Delivery: {new Date(estimatedDelivery).toLocaleDateString()}</p>
          )}
        </div>
      </div>

      <div className="relative">
        {/* Progress Line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
        <div
          className="absolute left-6 top-0 w-0.5 bg-primary transition-all duration-500"
          style={{ height: `${(statusIndex / (steps.length - 1)) * 100}%` }}
        />

        {/* Steps */}
        <div className="space-y-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = index <= statusIndex;
            const isCurrent = index === statusIndex;

            return (
              <div key={step.id} className="relative flex items-start gap-4">
                {/* Icon */}
                <div
                  className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                    isCompleted
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-background"
                  } ${isCurrent ? "shadow-soft-md scale-110" : ""}`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                {/* Content */}
                <div className="flex-1 pt-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4
                      className={`font-semibold ${
                        isCompleted ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {step.label}
                    </h4>
                    {isCurrent && (
                      <Badge variant="outline" className="text-xs">
                        Current
                      </Badge>
                    )}
                  </div>
                  <p
                    className={`text-sm ${
                      isCompleted ? "text-muted-foreground" : "text-muted-foreground/50"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
};

export default OrderTracking;
