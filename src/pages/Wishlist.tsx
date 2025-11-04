import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useWishlist } from "@/contexts/WishlistContext";
import { useCart } from "@/contexts/CartContext";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { toast } from "sonner";

const Wishlist = () => {
  const { items, removeItem } = useWishlist();
  const { addItem: addToCart } = useCart();

  const handleAddToCart = (item: any) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.discountPrice || item.price,
      quantity: 1,
      image: item.image,
    });
    toast.success("Added to cart!");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center py-16">
          <div className="text-center">
            <Heart className="h-24 w-24 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-6">Save items you love for later</p>
            <Link to="/products">
              <Button className="gradient-primary hover:opacity-90">
                Browse Products
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 flex-1">
        <h1 className="text-3xl font-bold mb-8">My Wishlist ({items.length})</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <Card key={item.id} className="group overflow-hidden border-border hover:shadow-soft-md transition-smooth">
              <div className="relative overflow-hidden aspect-square">
                <Link to={`/product/${item.id}`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                  />
                </Link>
                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm hover:bg-destructive hover:text-destructive-foreground"
                  onClick={() => {
                    removeItem(item.id);
                    toast.success("Removed from wishlist");
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <CardContent className="p-4 space-y-3">
                <Link to={`/product/${item.id}`}>
                  <h3 className="font-semibold text-foreground hover:text-primary transition-base line-clamp-2">
                    {item.name}
                  </h3>
                </Link>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {item.discountPrice ? (
                      <>
                        <span className="text-lg font-bold text-primary">${item.discountPrice}</span>
                        <span className="text-sm text-muted-foreground line-through">${item.price}</span>
                      </>
                    ) : (
                      <span className="text-lg font-bold text-foreground">${item.price}</span>
                    )}
                  </div>
                </div>
                <Button
                  size="sm"
                  className="w-full gradient-primary hover:opacity-90 transition-base"
                  onClick={() => handleAddToCart(item)}
                >
                  <ShoppingCart className="h-4 w-4 mr-1" />
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Wishlist;
