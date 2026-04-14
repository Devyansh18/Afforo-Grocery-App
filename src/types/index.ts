export type ProductType = {
  id: string;
  name: string;
  weight: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string | any;
  category: string;
  isServiceable?: boolean;
  outOfStock?: boolean;
};

export type CartItemType = {
  product: ProductType;
  quantity: number;
};
