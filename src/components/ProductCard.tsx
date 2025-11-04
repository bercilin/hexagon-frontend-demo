import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Heart, ArrowLeftRight, Zap } from "lucide-react";
import { useWishlist } from "@/contexts/WishlistContext";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  discountPrice?: number;
  image: string;
  category: string;
  inStock: boolean;
}

const ProductCard = ({ id, name, price, discountPrice, image, category, inStock }: ProductCardProps) => {
  const navigate = useNavigate();
  const { addItem, removeItem, isInWishlist } = useWishlist();
  const { addItem: addToCart } = useCart();
  const discount = discountPrice ? Math.round(((price - discountPrice) / price) * 100) : 0;

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isInWishlist(id)) {
      removeItem(id);
      toast.success("Removed from wishlist");
    } else {
      addItem({ id, name, price, discountPrice, image });
      toast.success("Added to wishlist");
    }
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    const compareProducts = JSON.parse(localStorage.getItem("compareProducts") || "[]");
    
    if (compareProducts.length >= 3) {
      toast.error("Maximum 3 products can be compared");
      return;
    }

    if (compareProducts.find((p: any) => p.id === id)) {
      toast.error("Product already in comparison");
      return;
    }

    compareProducts.push({
      id,
      name,
      price,
      discountPrice,
      image,
      category,
      rating: 4.5,
      reviews: 128,
      specs: {
        Brand: "Sample Brand",
        Model: name,
        Category: category,
        Price: `₹${discountPrice || price}`,
      },
    });

    localStorage.setItem("compareProducts", JSON.stringify(compareProducts));
    toast.success("Added to comparison");
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      id,
      name,
      price: discountPrice || price,
      quantity: 1,
      image,
    });
    toast.success("Added to cart!");
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      id,
      name,
      price: discountPrice || price,
      quantity: 1,
      image,
    });
    navigate("/checkout");
  };

  return (
    <Card className="group overflow-hidden border-border hover:shadow-soft-md transition-smooth">
      <div className="relative overflow-hidden aspect-square">
        <Link to={`/product/${id}`}>
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
          />
        </Link>
        {discount > 0 && (
          <Badge className="absolute top-2 left-2 bg-secondary text-secondary-foreground text-xs">
            -{discount}%
          </Badge>
        )}
        {!inStock && (
          <Badge variant="destructive" className="absolute top-2 left-2 text-xs">
            Out of Stock
          </Badge>
        )}
        <div className="absolute top-2 right-2 flex gap-1.5">
          <Button
            size="icon"
            variant="ghost"
            className={`h-8 w-8 bg-card/90 backdrop-blur-sm hover:bg-card opacity-0 group-hover:opacity-100 transition-smooth ${
              isInWishlist(id) ? "opacity-100 text-destructive" : ""
            }`}
            onClick={handleWishlist}
          >
            <Heart className={`h-3.5 w-3.5 ${isInWishlist(id) ? "fill-current" : ""}`} />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-8 w-8 bg-card/90 backdrop-blur-sm hover:bg-card opacity-0 group-hover:opacity-100 transition-smooth"
            onClick={handleCompare}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
      <CardContent className="p-3 md:p-4 space-y-2 md:space-y-3">
        <div>
          <Badge variant="secondary" className="mb-1.5 text-xs font-light">
            {category}
          </Badge>
          <Link to={`/product/${id}`}>
            <h3 className="text-sm md:text-base font-medium text-foreground hover:text-primary transition-base line-clamp-2">
              {name}
            </h3>
          </Link>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            {discountPrice ? (
              <>
                <span className="text-base md:text-lg font-semibold text-foreground">₹{discountPrice}</span>
                <span className="text-xs md:text-sm text-muted-foreground line-through">₹{price}</span>
              </>
            ) : (
              <span className="text-base md:text-lg font-semibold text-foreground">₹{price}</span>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              className="flex-1 text-xs md:text-sm"
              disabled={!inStock}
              onClick={handleAddToCart}
            >
              <ShoppingCart className="h-3 w-3 md:h-4 md:w-4 mr-1" />
              Add
            </Button>
            <Button
              size="sm"
              className="flex-1 bg-primary hover:bg-primary-hover text-primary-foreground text-xs md:text-sm"
              disabled={!inStock}
              onClick={handleBuyNow}
            >
              <Zap className="h-3 w-3 md:h-4 md:w-4 mr-1" />
              Buy
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
