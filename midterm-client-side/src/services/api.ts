import type { Product, Supplier, Order } from "../types";

const API_BASE_URL = "http://localhost:3000";

const handleResponse = async (response: Response) => {
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "An error occurred with the API call.");
    }
    if (response.status === 204) return null;
    const json = await response.json();
    return json.data !== undefined ? json.data : json;
};

export const api = {
    // --- Items ---
    getItems: (): Promise<Product[]> => fetch(`${API_BASE_URL}/items`).then(handleResponse),
    getItem: (id: string): Promise<Product> => fetch(`${API_BASE_URL}/items/${id}`).then(handleResponse),
    addItem: (product: Omit<Product, "id">): Promise<Product> =>
        fetch(`${API_BASE_URL}/items`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product),
        }).then(handleResponse),
    updateItem: (id: string, updates: Partial<Product>): Promise<Product> =>
        fetch(`${API_BASE_URL}/items/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updates),
        }).then(handleResponse),
    deleteItem: (id: string): Promise<void> =>
        fetch(`${API_BASE_URL}/items/${id}`, { method: "DELETE" }).then(handleResponse),

    // --- Suppliers ---
    getSuppliers: (): Promise<Supplier[]> => fetch(`${API_BASE_URL}/suppliers`).then(handleResponse),
    addSupplier: (name: string): Promise<Supplier> =>
        fetch(`${API_BASE_URL}/suppliers`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name }),
        }).then(handleResponse),
    updateSupplier: (id: string, name: string): Promise<Supplier> =>
        fetch(`${API_BASE_URL}/suppliers/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name }),
        }).then(handleResponse),
    deleteSupplier: (id: string): Promise<void> =>
        fetch(`${API_BASE_URL}/suppliers/${id}`, { method: "DELETE" }).then(handleResponse),

    // --- Orders ---
    getOrders: (): Promise<Order[]> => fetch(`${API_BASE_URL}/orders`).then(handleResponse),
    placeOrder: (items: { productId: string; quantity: number }[], address: string): Promise<Order> =>
        fetch(`${API_BASE_URL}/orders`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ items, address }),
        }).then(handleResponse),

    // --- Analytics ---
    getMonthlyRevenue: (): Promise<{ revenue: number }> =>
        fetch(`${API_BASE_URL}/analytics/revenue/monthly`).then(handleResponse),
    getTopWeeklyCategory: (): Promise<{ category: string }> =>
        fetch(`${API_BASE_URL}/analytics/categories/top-weekly`).then(handleResponse),
    getTopDailyItem: (): Promise<{ name: string }> =>
        fetch(`${API_BASE_URL}/analytics/items/top-daily`).then(handleResponse),
    getItemMargins: (): Promise<{ name: string; margin: number }[]> =>
        fetch(`${API_BASE_URL}/analytics/items/margins`).then(handleResponse),
    getTopProfitableSupplier: (): Promise<{ name: string }> =>
        fetch(`${API_BASE_URL}/analytics/suppliers/top-profitable`).then(handleResponse),
};
