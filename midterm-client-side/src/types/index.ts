export interface Product {
    id: string;
    name: string;
    price: number; // Selling price (must be >= 130% of supplierPrice)
    stock: number;
    category: string;
    supplierId: string;
    image: string;
    description: string;
    supplierPrice: number; // Original price from supplier
}

export interface Supplier {
    id: string;
    name: string;
}

export interface OrderItem {
    productId: string;
    quantity: number;
    price: number; // Price of item at the time of order
    supplierPrice: number; // Supplier price at the time of order (to calculate profit)
}

export interface Order {
    id: string;
    items: OrderItem[];
    address: string;
    orderDate: string; // ISO String format
    shopProfit: number; // Pre-calculated profit for the whole order
}

export interface CartItem extends Product {
    quantity: number;
}

export interface AnalyticsData {
    monthlyRevenue: number;
    topWeeklyCategory: string;
    topDailyItem: string;
    margins: { name: string; margin: number }[];
    topProfitableSupplier: string;
}
