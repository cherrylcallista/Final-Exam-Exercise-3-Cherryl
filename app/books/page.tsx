import { fetchProducts } from '@/utils/services'
import BookTable from './BookTable'

async function page() {
    const products = await fetchProducts();
    
    return (
        <div>
            <BookTable products={products.products} />
        </div>
    )
}

export default page
