import type { Product, Supplier, Order } from '../types';
import { initialProducts, initialSuppliers, initialOrders } from '../data/mockData';
import { v4 as uuidv4 } from 'uuid';

// In-memory data store
let products = [...initialProducts];
let suppliers = [...initialSuppliers];
let orders = [...initialOrders];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  // --- Products ---
  getProducts: async (): Promise<Product[]> => {
    await delay(500);
    return [...products];
  },
  
  getProduct: async (id: string): Promise<Product> => {
    await delay(300);
    const product = products.find(p => p.id === id);
    if (!product) throw new Error('Product not found');
    return { ...product };
  },

  addProduct: async (product: Omit<Product, 'id'>): Promise<Product> => {
    await delay(500);
    if (Math.round(product.price * 100) < Math.round(product.supplierPrice * 130)) {
      throw new Error('Price must be at least 30% higher than the supplier price.');
    }
    const newProduct = { ...product, id: uuidv4() };
    products.push(newProduct);
    return newProduct;
  },

  updateProduct: async (id: string, updates: Partial<Product>): Promise<Product> => {
    await delay(500);
    const index = products.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Product not found');

    const updatedProduct = { ...products[index], ...updates };
    
    if (Math.round(updatedProduct.price * 100) < Math.round(updatedProduct.supplierPrice * 130)) {
      throw new Error('Price must be at least 30% higher than the supplier price.');
    }

    products[index] = updatedProduct;
    return updatedProduct;
  },

  deleteProduct: async (id: string): Promise<void> => {
    await delay(500);
    products = products.filter(p => p.id !== id);
  },

  // --- Suppliers ---
  getSuppliers: async (): Promise<Supplier[]> => {
    await delay(500);
    return [...suppliers];
  },

  addSupplier: async (name: string): Promise<Supplier> => {
    await delay(500);
    const newSupplier = { id: uuidv4(), name };
    suppliers.push(newSupplier);
    return newSupplier;
  },

  updateSupplier: async (id: string, name: string): Promise<Supplier> => {
    await delay(500);
    const index = suppliers.findIndex(s => s.id === id);
    if (index === -1) throw new Error('Supplier not found');
    
    suppliers[index] = { ...suppliers[index], name };
    return suppliers[index];
  },

  deleteSupplier: async (id: string): Promise<void> => {
    await delay(500);
    suppliers = suppliers.filter(s => s.id !== id);
    // Cascade delete products
    products = products.filter(p => p.supplierId !== id);
  },

  // --- Orders ---
  getOrders: async (): Promise<Order[]> => {
    await delay(500);
    return [...orders];
  },

  placeOrder: async (orderItems: { productId: string; quantity: number }[], address: string): Promise<Order> => {
    await delay(800);
    
    if (orderItems.length > 10) {
      throw new Error('Maximum of 10 unique items per order allowed.');
    }
    
    const totalQuantity = orderItems.reduce((sum, item) => sum + item.quantity, 0);
    if (totalQuantity > 50) {
      throw new Error('Maximum of 50 items total per order allowed.');
    }

    let shopProfit = 0;
    const finalItems = [];

    // Verify stock and calculate profit
    for (const item of orderItems) {
      const product = products.find(p => p.id === item.productId);
      if (!product) throw new Error(`Product ${item.productId} not found`);
      if (product.stock < item.quantity) {
        throw new Error(`Not enough stock for ${product.name}`);
      }
      
      const profitPerItem = product.price - product.supplierPrice;
      shopProfit += profitPerItem * item.quantity;
      
      finalItems.push({
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
        supplierPrice: product.supplierPrice
      });
    }

    // Deduct stock
    for (const item of orderItems) {
      const index = products.findIndex(p => p.id === item.productId);
      products[index].stock -= item.quantity;
    }

    const newOrder: Order = {
      id: uuidv4(),
      items: finalItems,
      address,
      orderDate: new Date().toISOString(),
      shopProfit
    };

    orders.push(newOrder);
    return newOrder;
  }
};
