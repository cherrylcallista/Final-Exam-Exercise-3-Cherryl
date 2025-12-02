import { CategoryType, ProductType } from "./types";

const CATEGORIES_API_URL = "https://dummyjson.com/products/categories"; 
const ALL_PRODUCTS_URL = 'https://dummyjson.com/products';
const SINGLE_PRODUCTS_URL = (id: string | number): string => `${ALL_PRODUCTS_URL}/${id}`;

async function fetchCategories(): Promise<CategoryType[]> {
    try {
        const result = await fetch(CATEGORIES_API_URL);

        if (!result.ok) {
            console.error(`Failed to fetch categories: ${result.status} ${result.statusText}`);
            return [];
        }

        const data = await result.json();
        return data || [];
    } catch (error) {
        console.error("Error fetching categories data:", error);
        return [];
    }
}

async function fetchProducts() {
    try {
        const res = await fetch(ALL_PRODUCTS_URL, { 
            cache: 'no-store' 
        });

        if (!res.ok) {
            throw new Error(`Failed to fetch all users: ${res.status} ${res.statusText}`);
        }

        // Assuming the dummyjson structure: { users: [User, ...] }
        const data = await res.json();
        return data || [];
    } catch (error) {
        console.error("Error fetching all users:", error);
        throw error;
    }
}

async function fetchProductById(id: string | number): Promise<ProductType | null> {
    const url = SINGLE_PRODUCTS_URL(id);
    
    try {
        const res = await fetch(url);
        
        if (res.status === 404) {
            console.warn(`Product with ID ${id} not found (404).`);
            return null;
        }

        if (!res.ok) {
            throw new Error(`Failed to fetch user ID ${id}: ${res.status} ${res.statusText}`);
        }

        // The API returns the User object directly
        const user = await res.json();
        return user;
        
    } catch (error) {
        console.error(`Error fetching user ID ${id}:`, error);
        return null;
    }
}


export { fetchCategories, fetchProducts, fetchProductById }