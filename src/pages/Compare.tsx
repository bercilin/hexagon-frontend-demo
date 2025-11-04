import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X, ShoppingCart, Heart, ArrowLeft } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { toast } from "sonner";

interface CompareProduct {
  id: string;
  name: string;
  price: number;
  discountPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  specs: {
    [key: string]: string;
  };
}

const Compare = () => {
  const { addItem } = useCart();
  const { addItem: addToWishlist } = useWishlist();
  const [compareProducts, setCompareProducts] = useState<CompareProduct[]>([]);

  useEffect(() => {
    // Load from localStorage or URL params
    const stored = localStorage.getItem("compareProducts");
    if (stored) {
      setCompareProducts(JSON.parse(stored));
    }
  }, []);

  const removeProduct = (id: string) => {
    const updated = compareProducts.filter((p) => p.id !== id);
    setCompareProducts(updated);
    localStorage.setItem("compareProducts", JSON.stringify(updated));
    toast.success("Product removed from comparison");
  };

  const handleAddToCart = (product: CompareProduct) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.discountPrice || product.price,
      image: product.image,
      quantity: 1,
    });
  };

  const handleAddToWishlist = (product: CompareProduct) => {
    addToWishlist({
      id: product.id,
      name: product.name,
      price: product.price,
      discountPrice: product.discountPrice,
      image: product.image,
    });
  };

  // Get all unique spec keys
  const allSpecs = Array.from(
    new Set(compareProducts.flatMap((p) => Object.keys(p.specs)))
  );

  if (compareProducts.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center max-w-md px-4">
            <h2 className="text-2xl font-bold mb-4">No Products to Compare</h2>
            <p className="text-muted-foreground mb-6">
              Start adding products to compare their features and specifications side by side.
            </p>
            <Link to="/products">
              <Button className="gradient-primary">Browse Products</Button>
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
        <div className="flex items-center gap-4 mb-8">
          <Link to="/products">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold mb-2">Compare Products</h1>
            <p className="text-muted-foreground">
              Compare up to 3 products side by side
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Card className="p-6 shadow-soft min-w-[800px]">
            <div className="grid grid-cols-4 gap-4">
              {/* Header Column */}
              <div className="space-y-4">
                <div className="h-64"></div>
                <div className="font-semibold text-sm text-muted-foreground">PRICE</div>
                <div className="font-semibold text-sm text-muted-foreground">RATING</div>
                <div className="font-semibold text-sm text-muted-foreground">CATEGORY</div>
                <div className="h-24"></div>
                {allSpecs.map((spec) => (
                  <div key={spec} className="font-semibold text-sm text-muted-foreground uppercase">
                    {spec}
                  </div>
                ))}
              </div>

              {/* Product Columns */}
              {compareProducts.map((product) => (
                <div key={product.id} className="space-y-4">
                  {/* Product Card */}
                  <div className="relative">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute -top-2 -right-2 z-10 bg-background shadow-soft"
                      onClick={() => removeProduct(product.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                    <Link to={`/products/${product.id}`}>
                      <h3 className="font-semibold hover:text-primary transition-smooth">
                        {product.name}
                      </h3>
                    </Link>
                  </div>

                  {/* Price */}
                  <div>
                    <div className="font-bold text-lg">
                      ${product.discountPrice || product.price}
                    </div>
                    {product.discountPrice && (
                      <div className="text-sm text-muted-foreground line-through">
                        ${product.price}
                      </div>
                    )}
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2">
                    <div className="flex text-yellow-500">
                      {"★".repeat(Math.floor(product.rating))}
                      {"☆".repeat(5 - Math.floor(product.rating))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      ({product.reviews})
                    </span>
                  </div>

                  {/* Category */}
                  <div>
                    <Badge variant="secondary">{product.category}</Badge>
                  </div>

                  {/* Actions */}
                  <div className="space-y-2">
                    <Button
                      className="w-full gradient-primary"
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Add to Cart
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => handleAddToWishlist(product)}
                    >
                      <Heart className="mr-2 h-4 w-4" />
                      Wishlist
                    </Button>
                  </div>

                  {/* Specs */}
                  {allSpecs.map((spec) => (
                    <div key={spec} className="text-sm">
                      {product.specs[spec] || "—"}
                    </div>
                  ))}
                </div>
              ))}

              {/* Empty slots */}
              {Array.from({ length: 3 - compareProducts.length }).map((_, i) => (
                <div key={`empty-${i}`} className="space-y-4">
                  <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
                    <div className="text-center p-4">
                      <p className="text-sm text-muted-foreground mb-2">
                        Add product to compare
                      </p>
                      <Link to="/products">
                        <Button variant="outline" size="sm">Browse Products</Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Compare;
