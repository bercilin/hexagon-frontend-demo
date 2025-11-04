import { APIResponse, HttpStatus, User, Product, Order, CartItem, WishlistItem, Coupon, Category, Brand, Color, Size, Address } from "@/types/api";

// Simulate network delay
const delay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Helper to create API response
const createResponse = <T>(data: T, status: boolean = true, message: string = "Success"): APIResponse<T> => ({
  httpStatus: status ? HttpStatus.OK : HttpStatus.BAD_REQUEST,
  message,
  status,
  data,
});

export const authAPI = {
  login: async (email: string, password: string): Promise<APIResponse<User>> => {
    await delay();
    const mockUser: User = {
      id: "1",
      email,
      name: email.split("@")[0],
    };
    localStorage.setItem("user", JSON.stringify(mockUser));
    return createResponse(mockUser, true, "Login successful");
  },

  signup: async (email: string, password: string, name: string): Promise<APIResponse<User>> => {
    await delay();
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
    };
    localStorage.setItem("user", JSON.stringify(mockUser));
    return createResponse(mockUser, true, "Account created successfully");
  },

  logout: async (): Promise<APIResponse<null>> => {
    await delay(200);
    localStorage.removeItem("user");
    return createResponse(null, true, "Logged out successfully");
  },

  getCurrentUser: (): User | null => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  },
};

export const productsAPI = {
  getAll: async (): Promise<APIResponse<Product[]>> => {
    await delay();
    const products = JSON.parse(localStorage.getItem("products") || "[]");
    return createResponse(products, true, "Products fetched successfully");
  },

  getById: async (id: string): Promise<APIResponse<Product | null>> => {
    await delay();
    const products = JSON.parse(localStorage.getItem("products") || "[]");
    const product = products.find((p: Product) => p.id === id);
    return createResponse(product, !!product, product ? "Product found" : "Product not found");
  },

  create: async (product: Omit<Product, "id">): Promise<APIResponse<Product>> => {
    await delay();
    const newProduct = {
      ...product,
      id: Math.random().toString(36).substr(2, 9),
    };
    const products = JSON.parse(localStorage.getItem("products") || "[]");
    products.push(newProduct);
    localStorage.setItem("products", JSON.stringify(products));
    return createResponse(newProduct, true, "Product created successfully");
  },

  update: async (id: string, updates: Partial<Product>): Promise<APIResponse<Product>> => {
    await delay();
    const products = JSON.parse(localStorage.getItem("products") || "[]");
    const index = products.findIndex((p: Product) => p.id === id);
    if (index === -1) {
      return createResponse({} as Product, false, "Product not found");
    }
    products[index] = { ...products[index], ...updates };
    localStorage.setItem("products", JSON.stringify(products));
    return createResponse(products[index], true, "Product updated successfully");
  },

  delete: async (id: string): Promise<APIResponse<null>> => {
    await delay();
    const products = JSON.parse(localStorage.getItem("products") || "[]");
    const filtered = products.filter((p: Product) => p.id !== id);
    localStorage.setItem("products", JSON.stringify(filtered));
    return createResponse(null, true, "Product deleted successfully");
  },
};

export const ordersAPI = {
  getAll: async (): Promise<APIResponse<Order[]>> => {
    await delay();
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    return createResponse(orders, true, "Orders fetched successfully");
  },

  getById: async (id: string): Promise<APIResponse<Order | null>> => {
    await delay();
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    const order = orders.find((o: Order) => o.id === id);
    return createResponse(order, !!order, order ? "Order found" : "Order not found");
  },

  create: async (order: Omit<Order, "id" | "date">): Promise<APIResponse<Order>> => {
    await delay();
    const newOrder: Order = {
      ...order,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
    };
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    orders.unshift(newOrder);
    localStorage.setItem("orders", JSON.stringify(orders));
    return createResponse(newOrder, true, "Order placed successfully");
  },

  updateStatus: async (id: string, status: string): Promise<APIResponse<Order>> => {
    await delay();
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    const index = orders.findIndex((o: Order) => o.id === id);
    if (index === -1) {
      return createResponse({} as Order, false, "Order not found");
    }
    orders[index].status = status;
    localStorage.setItem("orders", JSON.stringify(orders));
    return createResponse(orders[index], true, "Order status updated successfully");
  },
};

export const couponsAPI = {
  getAll: async (): Promise<APIResponse<Coupon[]>> => {
    await delay();
    const coupons = JSON.parse(localStorage.getItem("coupons") || "[]");
    return createResponse(coupons, true, "Coupons fetched successfully");
  },

  validate: async (code: string): Promise<APIResponse<Coupon | null>> => {
    await delay();
    const coupons = JSON.parse(localStorage.getItem("coupons") || "[]");
    const coupon = coupons.find((c: Coupon) => c.code === code.toUpperCase() && c.active);
    return createResponse(coupon, !!coupon, coupon ? "Coupon valid" : "Invalid or inactive coupon");
  },
};

export const cartAPI = {
  get: (): CartItem[] => {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  },

  save: (items: CartItem[]): void => {
    localStorage.setItem("cart", JSON.stringify(items));
  },
};

export const wishlistAPI = {
  get: (): WishlistItem[] => {
    return JSON.parse(localStorage.getItem("wishlist") || "[]");
  },

  save: (items: WishlistItem[]): void => {
    localStorage.setItem("wishlist", JSON.stringify(items));
  },
};

export const masterAPI = {
  getMasterDataToAddProduct: async (): Promise<APIResponse<{
    brands: Brand[];
    productCategories: Category[];
    productColors: Color[];
    productSizes: Size[];
  }>> => {
    await delay();
    return createResponse({
      brands: [
        { code: "LUXE_FIT", name: "Luxe Fit" },
        { code: "MINIMALIST", name: "Minimalist" },
        { code: "URBAN_ACTIVE", name: "Urban Active" },
        { code: "ESSENTIALS", name: "Essentials" },
      ],
      productCategories: [
        { code: "LEGGINGS", name: "Leggings" },
        { code: "TOPS", name: "Tops" },
        { code: "SPORTS_BRA", name: "Sports Bra" },
        { code: "JACKETS", name: "Jackets" },
        { code: "SHORTS", name: "Shorts" },
      ],
      productColors: [
        { code: "BLACK", name: "Black", hex: "#000000" },
        { code: "GREY", name: "Grey", hex: "#808080" },
        { code: "WHITE", name: "White", hex: "#FFFFFF" },
        { code: "BEIGE", name: "Beige", hex: "#F5F5DC" },
        { code: "OLIVE", name: "Olive", hex: "#808000" },
        { code: "NAVY", name: "Navy", hex: "#000080" },
      ],
      productSizes: [
        { code: "XS", name: "Extra Small" },
        { code: "S", name: "Small" },
        { code: "M", name: "Medium" },
        { code: "L", name: "Large" },
        { code: "XL", name: "Extra Large" },
        { code: "XXL", name: "2X Large" },
      ],
    }, true, "Master data fetched successfully");
  },
};

export const addressAPI = {
  getAll: async (userId: string): Promise<APIResponse<Address[]>> => {
    await delay();
    const addresses = JSON.parse(localStorage.getItem(`addresses_${userId}`) || "[]");
    return createResponse(addresses, true, "Addresses fetched successfully");
  },

  create: async (userId: string, address: Omit<Address, "id">): Promise<APIResponse<Address>> => {
    await delay();
    const newAddress: Address = {
      ...address,
      id: Math.random().toString(36).substr(2, 9),
    };
    const addresses = JSON.parse(localStorage.getItem(`addresses_${userId}`) || "[]");
    addresses.push(newAddress);
    localStorage.setItem(`addresses_${userId}`, JSON.stringify(addresses));
    return createResponse(newAddress, true, "Address created successfully");
  },

  update: async (userId: string, id: string, updates: Partial<Address>): Promise<APIResponse<Address>> => {
    await delay();
    const addresses = JSON.parse(localStorage.getItem(`addresses_${userId}`) || "[]");
    const index = addresses.findIndex((a: Address) => a.id === id);
    if (index === -1) {
      return createResponse({} as Address, false, "Address not found");
    }
    addresses[index] = { ...addresses[index], ...updates };
    localStorage.setItem(`addresses_${userId}`, JSON.stringify(addresses));
    return createResponse(addresses[index], true, "Address updated successfully");
  },

  delete: async (userId: string, id: string): Promise<APIResponse<null>> => {
    await delay();
    const addresses = JSON.parse(localStorage.getItem(`addresses_${userId}`) || "[]");
    const filtered = addresses.filter((a: Address) => a.id !== id);
    localStorage.setItem(`addresses_${userId}`, JSON.stringify(filtered));
    return createResponse(null, true, "Address deleted successfully");
  },
};
