import { Dispatch, SetStateAction } from "react"

type ProductType = {
    id: number,
    title: string,
    brand: string,
    category: string,
    thumbnail: string,
    description: string,
    price: number,
    discountPercentage: number,
    rating: number,
    stock: number
}

type CategoryType = {
    slug: string,
    name: string,
    url: string
}

type AppContextType = {
    theme: "light" | "dark",
    isLoggedIn: boolean, 
    userName: string | null,
    selectedCategory: string | null,
    toggleTheme: () => void,
    login: (user: string) => void,
    logout: () => void,
    setSelectedCategory: Dispatch<SetStateAction<string | null>>,
}

type EditFormValues = {
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
}

export type { ProductType, CategoryType, AppContextType, EditFormValues }