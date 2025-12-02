import DashboardLayout from "./components/DashboardLayout"
import { fetchCategories, fetchProducts } from "@/utils/services";
 
async function page() {
    const categories = await fetchCategories();
    const products = await fetchProducts();

    return (
        <>
            <DashboardLayout 
                categories={categories}
                products={products.products}
            />
        </>
    )
}

export default page
