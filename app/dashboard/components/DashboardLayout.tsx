"use client";
import { useEffect, useState } from 'react';
import { TotalBooks, RandomBooks, CategoriesList } from "./exportComponents";
import { CategoryType, ProductType } from '@/utils/types';

type DashboardLayoutType = {
    categories: CategoryType[],
    products: ProductType[]
}

function DashboardLayout({ categories, products }: DashboardLayoutType) {
    const [ randomProduct, setRandomProduct ] = useState<ProductType>({
        id: 0,
        title: "",
        brand: "",
        category: "",
        thumbnail: "",
        description: "",
        price: 0,
        discountPercentage: 0,
        rating: 0,
        stock: 0
    })

    async function fetchRandomStudent() {
        const totalRes = await fetch('https://dummyjson.com/products?limit=0');
        const totalData = await totalRes.json();
        const total = totalData.total;

        const randomId = Math.floor(Math.random() * total) + 1;
        const result = await fetch(`https://dummyjson.com/products/${randomId}`);
        const product = await result.json();
        
        setRandomProduct(product)
    }

    useEffect(() => {
        fetchRandomStudent()
    }, [])
        

    console.log(products.length)
    return (
        <div className="grid grid-cols-3 gap-8">
            <TotalBooks totalBooks={products.length} />
            <RandomBooks book={randomProduct} />
            <CategoriesList categories={categories} />
        </div>
    )
}

export default DashboardLayout
