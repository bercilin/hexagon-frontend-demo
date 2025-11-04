import { useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Heart, Star, Truck, Shield, RotateCcw, Zap, Info } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist();
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("#000000");
  const [quantity, setQuantity] = useState(1);

  // Mock product data with Indian theme
  const product = {
    id: "1",
    name: "Premium High-Waist Leggings",
    price: 2999,
    discountPrice: 1499,
    images: [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1434510423563-94f0fc7eb4d3?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&h=800&fit=crop",
    ],
    category: "Leggings",
    brand: "FitFlex",
    inStock: true,
    stockCount: 45,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Navy", hex: "#1e3a8a" },
      { name: "Burgundy", hex: "#991b1b" },
      { name: "Olive", hex: "#4d7c0f" },
    ],
    rating: 4.5,
    reviews: 128,
    description: [
      "Premium 4-way stretch fabric for maximum comfort",
      "High-waist design for better support and coverage",
      "Moisture-wicking technology keeps you dry",
      "Squat-proof and non-see-through material",
      "Perfect for yoga, gym, running, or casual wear",
      "Breathable and quick-dry fabric",
      "Durable construction with flatlock seams",
    ],
  };

  const discount = Math.round(((product.price - product.discountPrice) / product.price) * 100);
  const selectedColorName = product.colors.find(c => c.hex === selectedColor)?.name || "Black";

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.discountPrice,
      quantity,
      image: product.images[0],
      size: selectedSize,
      color: selectedColorName,
    });
    toast.success("Added to cart!", {
      description: `${quantity} × ${product.name}`,
    });
  };

  const handleWishlist = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      toast.success("Removed from wishlist");
    } else {
      addToWishlist({
        id: product.id,
        name: product.name,
        price: product.price,
        discountPrice: product.discountPrice,
        image: product.images[0],
      });
      toast.success("Added to wishlist");
    }
  };

  const handleBuyNow = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.discountPrice,
      quantity,
      image: product.images[0],
      size: selectedSize,
      color: selectedColorName,
    });
    navigate("/checkout");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Images Carousel */}
          <div className="space-y-4">
            <Carousel className="w-full">
              <CarouselContent>
                {product.images.map((image, index) => (
                  <CarouselItem key={index}>
                    <div className="aspect-square rounded-2xl overflow-hidden bg-muted shadow-soft-md">
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>
            <div className="grid grid-cols-3 gap-3">
              {product.images.map((image, index) => (
                <div key={index} className="aspect-square rounded-lg overflow-hidden bg-muted cursor-pointer hover:opacity-80 transition-base border-2 border-transparent hover:border-primary">
                  <img src={image} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <Badge className="mb-3">{product.category}</Badge>
              <h1 className="text-2xl md:text-3xl font-bold mb-3">{product.name}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-secondary text-secondary"
                          : "text-muted"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-primary">₹{product.discountPrice}</span>
              <span className="text-xl text-muted-foreground line-through">₹{product.price}</span>
              <Badge className="bg-secondary text-secondary-foreground">-{discount}%</Badge>
            </div>

            {/* Description Accordion */}
            <Accordion type="single" collapsible defaultValue="description">
              <AccordionItem value="description">
                <AccordionTrigger className="text-base font-medium">Product Details</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2">
                    {product.description.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                        <span className="text-primary mt-1">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            {/* Colors */}
            <div>
              <Label className="text-sm font-medium mb-3 block">Color: {selectedColorName}</Label>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color.hex}
                    onClick={() => setSelectedColor(color.hex)}
                    className={`w-10 h-10 rounded-full border-2 transition-base ${
                      selectedColor === color.hex
                        ? "border-primary ring-2 ring-primary ring-offset-2"
                        : "border-border hover:border-primary/50"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Sizes with Size Guide */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Label className="text-sm font-medium">Size: {selectedSize}</Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <Info className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="right" className="p-0">
                      <img 
                        src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=300&fit=crop" 
                        alt="Size Guide" 
                        className="w-80 rounded"
                      />
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <div className="flex gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-lg border-2 transition-base font-medium ${
                      selectedSize === size
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <Label className="text-sm font-medium mb-3 block">Quantity</Label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </Button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                >
                  +
                </Button>
                <span className="text-sm text-muted-foreground ml-2">
                  {product.stockCount} available
                </span>
              </div>
            </div>

            {/* Actions - Sticky on Mobile */}
            <div className="flex flex-col gap-3 sticky bottom-0 left-0 right-0 bg-card p-4 -mx-4 md:static md:bg-transparent md:p-0 md:m-0 border-t md:border-t-0 border-border z-10">
              <div className="flex gap-3">
                <Button
                  size="lg"
                  className="flex-1 bg-primary hover:bg-primary-hover text-primary-foreground"
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
                <Button
                  size="lg"
                  variant={isInWishlist(product.id) ? "default" : "outline"}
                  className={isInWishlist(product.id) ? "bg-destructive hover:bg-destructive/90" : ""}
                  onClick={handleWishlist}
                >
                  <Heart className={`h-5 w-5 ${isInWishlist(product.id) ? "fill-current" : ""}`} />
                </Button>
              </div>
              <Button
                size="lg"
                variant="secondary"
                className="w-full"
                onClick={handleBuyNow}
              >
                <Zap className="mr-2 h-5 w-5" />
                Buy Now
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="text-center">
                <Truck className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-xs text-muted-foreground">Free Shipping</p>
              </div>
              <div className="text-center">
                <Shield className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-xs text-muted-foreground">Secure Payment</p>
              </div>
              <div className="text-center">
                <RotateCcw className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-xs text-muted-foreground">Easy Returns</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <Separator className="my-12" />
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
          <div className="space-y-6">
            {[
              { name: "Priya S.", rating: 5, comment: "Perfect fit and super comfortable! Great quality for the price.", date: "2 days ago" },
              { name: "Anjali M.", rating: 4, comment: "Love the fabric quality. Would definitely recommend!", date: "1 week ago" },
              { name: "Sneha R.", rating: 5, comment: "Best leggings I've bought! Worth every rupee.", date: "2 weeks ago" },
            ].map((review, idx) => (
              <Card key={idx} className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold">{review.name}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating ? "fill-secondary text-secondary" : "text-muted"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{review.date}</p>
                </div>
                <p className="text-muted-foreground">{review.comment}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

const Label = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <label className={className}>{children}</label>
);

export default ProductDetail;
