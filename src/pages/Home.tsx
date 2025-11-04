import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Sparkles, ShieldCheck, Package } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import heroBestSeller from "@/assets/hero-best-seller.jpg";
import heroNewArrivals from "@/assets/hero-new-arrivals.jpg";
import productLeggings1 from "@/assets/product-leggings-1.jpg";
import productLeggings2 from "@/assets/product-leggings-2.jpg";
import productLeggings3 from "@/assets/product-leggings-3.jpg";
import productTop1 from "@/assets/product-top-1.jpg";
import categoryLeggings from "@/assets/category-leggings.jpg";
import categoryTops from "@/assets/category-tops.jpg";
import categoryYoga from "@/assets/category-yoga.jpg";
import categorySportswear from "@/assets/category-sportswear.jpg";
import { useRef, useState, useEffect } from "react";

const Home = () => {
  const [showBanner, setShowBanner] = useState(true);
  
  const heroAutoplayPlugin = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );
  const categoryAutoplayPlugin = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  useEffect(() => {
    const handleScroll = () => {
      setShowBanner(window.scrollY < 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const featuredProducts = [
    {
      id: "1",
      name: "Premium High-Waist Leggings",
      price: 89.99,
      discountPrice: 69.99,
      image: productLeggings1,
      category: "Leggings",
      inStock: true,
    },
    {
      id: "2",
      name: "Essential Grey Leggings",
      price: 79.99,
      discountPrice: 59.99,
      image: productLeggings2,
      category: "Leggings",
      inStock: true,
    },
    {
      id: "3",
      name: "Classic Black Yoga Leggings",
      price: 94.99,
      image: productLeggings3,
      category: "Leggings",
      inStock: true,
    },
    {
      id: "4",
      name: "Light Yellow Sports Bra",
      price: 49.99,
      discountPrice: 39.99,
      image: productTop1,
      category: "Tops",
      inStock: true,
    },
  ];

  const categories = [
    {
      id: "1",
      name: "Leggings",
      image: categoryLeggings,
    },
    {
      id: "2",
      name: "Tops & Sports Bras",
      image: categoryTops,
    },
    {
      id: "3",
      name: "Yoga Wear",
      image: categoryYoga,
    },
    {
      id: "4",
      name: "Sportswear",
      image: categorySportswear,
    },
  ];

  const heroSlides = [
    {
      image: heroBestSeller,
      title: "Best Seller",
      alt: "Best selling activewear collection",
    },
    {
      image: heroNewArrivals,
      title: "New Arrivals",
      alt: "New arrivals collection",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Discount Banner - Above Navbar */}
      <div 
        className={`bg-primary text-primary-foreground overflow-hidden h-10 flex items-center transition-transform duration-300 ${
          showBanner ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="animate-marquee whitespace-nowrap flex">
          <span className="mx-8 text-sm font-medium">🔥 Flat 40% Off on All Summer Collections 🔥</span>
          <span className="mx-8 text-sm font-medium">Free Shipping on Orders Above ₹999</span>
          <span className="mx-8 text-sm font-medium">🔥 Flat 40% Off on All Summer Collections 🔥</span>
          <span className="mx-8 text-sm font-medium">Free Shipping on Orders Above ₹999</span>
          <span className="mx-8 text-sm font-medium">🔥 Flat 40% Off on All Summer Collections 🔥</span>
          <span className="mx-8 text-sm font-medium">Free Shipping on Orders Above ₹999</span>
        </div>
      </div>

      <Navbar />

      {/* Hero Section - Image Carousel */}
      <section className="relative">
        <Carousel
          plugins={[heroAutoplayPlugin.current]}
          className="w-full"
          onMouseEnter={() => heroAutoplayPlugin.current.stop()}
          onMouseLeave={() => heroAutoplayPlugin.current.play()}
        >
          <CarouselContent>
            {heroSlides.map((slide, index) => (
              <CarouselItem key={index}>
                <div className="relative h-[100vh] max-h-screen w-full">
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    className="w-full h-full object-cover object-center md:object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 md:p-12">
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-white mb-4 md:mb-6">
                      {slide.title}
                    </h2>
                    <Link to="/products">
                      <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                        Shop Now
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>
      </section>

      {/* Category Slider Section */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <Carousel
            plugins={[categoryAutoplayPlugin.current]}
            className="w-full"
            opts={{
              align: "start",
              loop: true,
            }}
            onMouseEnter={() => categoryAutoplayPlugin.current.stop()}
            onMouseLeave={() => categoryAutoplayPlugin.current.play()}
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {categories.map((category) => (
                <CarouselItem key={category.id} className="pl-2 md:pl-4 basis-full md:basis-1/4">
                  <Link to={`/products?category=${category.name}`}>
                    <div className="relative group overflow-hidden rounded-lg aspect-[3/4] cursor-pointer">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 p-4">
                        <h3 className="text-base md:text-lg font-medium text-white">
                          {category.name}
                        </h3>
                      </div>
                    </div>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>
      </section>

      {/* Features Section - Minimalist */}
      <section className="py-16 md:py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
                <Package className="h-8 w-8 text-foreground" />
              </div>
              <h3 className="text-lg font-medium">Free Shipping</h3>
              <p className="text-sm text-muted-foreground font-light">
                Complimentary delivery on all orders over ₹75
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
                <ShieldCheck className="h-8 w-8 text-foreground" />
              </div>
              <h3 className="text-lg font-medium">Premium Quality</h3>
              <p className="text-sm text-muted-foreground font-light">
                Handpicked fabrics for ultimate comfort
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
                <Sparkles className="h-8 w-8 text-foreground" />
              </div>
              <h3 className="text-lg font-medium">Timeless Design</h3>
              <p className="text-sm text-muted-foreground font-light">
                Minimalist aesthetics that never go out of style
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-light mb-2">Featured Collection</h2>
              <p className="text-muted-foreground font-light">Curated essentials for your wardrobe</p>
            </div>
            <Link to="/products">
              <Button variant="ghost" className="hidden md:flex">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-accent/30 to-secondary/20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-light mb-6">
            Join Our Community
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto font-light">
            Be the first to know about new arrivals, exclusive offers, and style inspiration.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="px-6 py-3 rounded-lg flex-1 bg-card border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button size="lg" className="bg-primary hover:bg-primary-hover text-primary-foreground">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
