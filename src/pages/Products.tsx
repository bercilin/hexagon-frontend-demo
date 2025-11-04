import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SlidersHorizontal, Search } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import productLeggings1 from "@/assets/product-leggings-1.jpg";
import productLeggings2 from "@/assets/product-leggings-2.jpg";
import productLeggings3 from "@/assets/product-leggings-3.jpg";
import productTop1 from "@/assets/product-top-1.jpg";

const Products = () => {
  const isMobile = useIsMobile();
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("featured");

  const allProducts = [
    {
      id: "1",
      name: "Premium High-Waist Leggings",
      price: 89.99,
      discountPrice: 69.99,
      image: productLeggings1,
      category: "Leggings",
      brand: "LUXE",
      inStock: true,
    },
    {
      id: "2",
      name: "Essential Grey Leggings",
      price: 79.99,
      discountPrice: 59.99,
      image: productLeggings2,
      category: "Leggings",
      brand: "ESSENCE",
      inStock: true,
    },
    {
      id: "3",
      name: "Classic Black Yoga Leggings",
      price: 94.99,
      image: productLeggings3,
      category: "Leggings",
      brand: "LUXE",
      inStock: true,
    },
    {
      id: "4",
      name: "Light Yellow Sports Bra",
      price: 49.99,
      discountPrice: 39.99,
      image: productTop1,
      category: "Tops",
      brand: "ACTIVE",
      inStock: true,
    },
    {
      id: "5",
      name: "Ribbed Tank Top",
      price: 39.99,
      image: productTop1,
      category: "Tops",
      brand: "ESSENCE",
      inStock: true,
    },
    {
      id: "6",
      name: "Seamless Sports Bra",
      price: 54.99,
      discountPrice: 44.99,
      image: productTop1,
      category: "Tops",
      brand: "ACTIVE",
      inStock: true,
    },
    {
      id: "7",
      name: "Pocket Leggings",
      price: 99.99,
      discountPrice: 79.99,
      image: productLeggings1,
      category: "Leggings",
      brand: "LUXE",
      inStock: true,
    },
    {
      id: "8",
      name: "Cropped Leggings",
      price: 69.99,
      image: productLeggings2,
      category: "Leggings",
      brand: "ESSENCE",
      inStock: true,
    },
  ];

  const categories = ["Leggings", "Tops", "Sports Bras", "Jackets"];
  const brands = ["LUXE", "ESSENCE", "ACTIVE"];

  const toggleCategory = (category: string) => {
    setSelectedCategories(current =>
      current.includes(category)
        ? current.filter(c => c !== category)
        : [...current, category]
    );
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands(current =>
      current.includes(brand)
        ? current.filter(b => b !== brand)
        : [...current, brand]
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedBrands([]);
    setPriceRange([0, 200]);
    setSortBy("featured");
  };

  const filteredProducts = useMemo(() => {
    let filtered = allProducts.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
      const price = product.discountPrice || product.price;
      const matchesPrice = price >= priceRange[0] && price <= priceRange[1];
      
      return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
    });

    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
        break;
      case "price-high":
        filtered.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
        break;
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return filtered;
  }, [allProducts, searchQuery, selectedCategories, selectedBrands, priceRange, sortBy]);

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="font-medium mb-3 text-sm">Categories</h3>
        <div className="space-y-3">
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={category}
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => toggleCategory(category)}
              />
              <Label htmlFor={category} className="text-sm cursor-pointer font-light">
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-medium mb-3 text-sm">Price Range</h3>
        <Slider
          min={0}
          max={200}
          step={5}
          value={priceRange}
          onValueChange={setPriceRange}
          className="mb-3"
        />
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>₹{priceRange[0]}</span>
          <span>₹{priceRange[1]}</span>
        </div>
      </div>

      {/* Brands */}
      <div>
        <h3 className="font-medium mb-3 text-sm">Brands</h3>
        <div className="space-y-3">
          {brands.map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox
                id={brand}
                checked={selectedBrands.includes(brand)}
                onCheckedChange={() => toggleBrand(brand)}
              />
              <Label htmlFor={brand} className="text-sm cursor-pointer font-light">
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Button variant="outline" className="w-full" onClick={clearFilters}>
        Clear Filters
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8 flex-1">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-light mb-4">All Products</h1>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <p className="text-muted-foreground font-light">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
            <div className="flex gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-initial">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-full sm:w-48 bg-card"
                />
              </div>
              {isMobile && (
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="icon">
                      <SlidersHorizontal className="h-4 w-4" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-[280px]">
                    <SheetHeader>
                      <SheetTitle>Filters</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">
                      <FilterContent />
                    </div>
                  </SheetContent>
                </Sheet>
              )}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[140px] bg-card">
                  <SelectValue placeholder="Sort" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low</SelectItem>
                  <SelectItem value="price-high">Price: High</SelectItem>
                  <SelectItem value="name">Name: A-Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Filters Sidebar */}
          {!isMobile && (
            <aside className="lg:w-64 flex-shrink-0">
              <div className="bg-card rounded-lg p-6 shadow-sm border border-border sticky top-4">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-medium">Filters</h2>
                  <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
                </div>
                <FilterContent />
              </div>
            </aside>
          )}

          {/* Products Grid */}
          <main className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground mb-4 font-light">No products found</p>
                <Button variant="outline" onClick={clearFilters}>
                  Clear all filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Products;
