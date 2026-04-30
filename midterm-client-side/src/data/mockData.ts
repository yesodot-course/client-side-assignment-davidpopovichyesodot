import type { Product, Supplier, Order } from '../types';

export const initialSuppliers: Supplier[] = [
  { id: 'sup1', name: 'Tech Distro Inc' },
  { id: 'sup2', name: 'Gadget Source' },
  { id: 'sup3', name: 'Audio Specialists' },
];

export const initialProducts: Product[] = [
  {
    id: 'prod1',
    name: 'Wireless Headphones',
    price: 150,
    supplierPrice: 100,
    stock: 50,
    category: 'Audio',
    supplierId: 'sup3',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    description: 'High-quality noise-canceling wireless headphones.',
  },
  {
    id: 'prod2',
    name: 'Mechanical Keyboard',
    price: 120,
    supplierPrice: 80,
    stock: 30,
    category: 'Peripherals',
    supplierId: 'sup1',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80',
    description: 'RGB mechanical keyboard with tactile switches.',
  },
  {
    id: 'prod3',
    name: 'Gaming Mouse',
    price: 80,
    supplierPrice: 50,
    stock: 45,
    category: 'Peripherals',
    supplierId: 'sup1',
    image: 'https://images.unsplash.com/photo-1527814050087-379381547962?w=500&q=80',
    description: 'Ergonomic gaming mouse with adjustable DPI.',
  },
  {
    id: 'prod4',
    name: '4K Monitor',
    price: 400,
    supplierPrice: 280,
    stock: 20,
    category: 'Displays',
    supplierId: 'sup2',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80',
    description: '27-inch 4K UHD monitor for professional use.',
  },
  {
    id: 'prod5',
    name: 'Bluetooth Speaker',
    price: 65,
    supplierPrice: 40,
    stock: 3, // Low stock on purpose
    category: 'Audio',
    supplierId: 'sup3',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80',
    description: 'Portable waterproof bluetooth speaker.',
  },
  {
    id: 'prod6',
    name: 'USB-C Docking Station',
    price: 150,
    supplierPrice: 100,
    stock: 25,
    category: 'Accessories',
    supplierId: 'sup2',
    image: 'https://images.unsplash.com/photo-1620288627223-53302f4e8c74?w=500&q=80',
    description: '10-in-1 USB-C docking station for laptops.',
  },
];

export const initialOrders: Order[] = [
  {
    id: 'ord1',
    address: '123 Main St, Tech City',
    orderDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    shopProfit: 60,
    items: [
      { productId: 'prod2', quantity: 1, price: 120, supplierPrice: 80 },
      { productId: 'prod3', quantity: 1, price: 80, supplierPrice: 60 }
    ],
  },
];
