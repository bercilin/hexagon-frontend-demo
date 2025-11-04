export enum HttpStatus {
  OK = 200,
  CREATED = 201,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  NOT_FOUND = 404,
  INTERNAL_SERVER_ERROR = 500,
}

export interface APIResponse<T> {
  httpStatus: HttpStatus;
  message: string;
  status: boolean;
  data: T;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface ProductSubItem {
  productSizeCode: string;
  productColorCode: string;
  productAssets: string[];
  actualPrice: number;
  discountPrice?: number;
  stock: number;
}

export interface Product {
  id: string;
  productName: string;
  productDescription: string;
  productCategoryCode: string;
  productBrandCode: string;
  productSubItems: ProductSubItem[];
  image: string;
  status: string;
}

export interface Category {
  code: string;
  name: string;
}

export interface Brand {
  code: string;
  name: string;
}

export interface Color {
  code: string;
  name: string;
  hex: string;
}

export interface Size {
  code: string;
  name: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  coupon?: string;
  shipping: number;
  tax: number;
  total: number;
  status: string;
  shippingAddress: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
  };
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  size?: string;
  color?: string;
}

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  discountPrice?: number;
  image: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: "percentage" | "fixed";
  discount: number;
  active: boolean;
  userLimit: number | "unlimited";
  validFrom: string;
  validTo: string;
}

export interface Address {
  id: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  isDefault: boolean;
}
