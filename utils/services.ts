import { EmployeeType } from "./types";

const DEPARTMENTS_API_URL = "https://dummyjson.com/c/3f1f-7c99-4492-805d"; 
                            // Custom API for departments
const ALL_USERS_URL = 'https://dummyjson.com/users';
const SINGLE_USERS_URL = (id: string | number): string => `${ALL_USERS_URL}/${id}`;

async function fetchDepartments() {
    try {
        const result = await fetch(DEPARTMENTS_API_URL);

        if (!result.ok) {
            console.error(`Failed to fetch categories: ${result.status} ${result.statusText}`);
            return [];
        }

        const data = await result.json();
        return data.departments || [];
    } catch (error) {
        console.error("Error fetching categories data:", error);
        return [];
    }
}

async function fetchUSers() {
    try {
        const res = await fetch(ALL_USERS_URL, { 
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

async function fetchUserById(id: string | number): Promise<EmployeeType | null> {
    const url = SINGLE_USERS_URL(id);
    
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


export { fetchDepartments, fetchUSers, fetchUserById }