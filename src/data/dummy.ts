import { ProductType } from '../types';

export const PRODUCTS: ProductType[] = [
  {
    id: 'out-1',
    name: 'Gold Premium Assam Tea Rich Taste & Irresistible',
    weight: '3x1kg',
    price: 199,
    originalPrice: 199,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1594631252845-29fc4586c552?q=80&w=200&auto=format&fit=crop', // Temporary image
    category: 'Tea',
    outOfStock: true,
  },
  {
    id: '1',
    name: 'Gold Premium Assam Tea Rich Taste & Irresistible',
    weight: '3x1kg',
    price: 199,
    originalPrice: 199,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1594631252845-29fc4586c552?q=80&w=200&auto=format&fit=crop',
    category: 'Tea',
  },
  {
    id: '2',
    name: 'Dairy milk Silk Chocolate Bar',
    weight: '64 g',
    price: 444,
    originalPrice: 444,
    discount: 0,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=200&auto=format&fit=crop',
    category: 'Chocolate',
  },
];

export const SIMILAR_PRODUCTS: ProductType[] = [
  {
    id: 'sim-1',
    name: 'Gold Premium Assam Tea Rich...',
    weight: '1kg',
    price: 444,
    originalPrice: 444,
    discount: 52,
    image: require('../assets/images/goldTea.png'),
    category: 'Tea',
  },
  {
    id: 'sim-2',
    name: 'Gold Premium Assam Tea Rich...',
    weight: '1kg',
    price: 444,
    originalPrice: 444,
    discount: 52,
    image: require('../assets/images/goldTea.png'),
    category: 'Tea',
  },
  {
    id: 'sim-3',
    name: 'Organic apple',
    weight: '1kg',
    price: 444,
    originalPrice: 444,
    discount: 52,
    image: require('../assets/images/organicApple.png'),
    category: 'Tea',
  },
];

export const FORGET_PRODUCTS: ProductType[] = [
  ...SIMILAR_PRODUCTS,
];
