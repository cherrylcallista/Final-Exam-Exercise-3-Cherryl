import { fetchProductById } from "@/utils/services"
import BookDetail from "./BookDetail"
import { notFound } from "next/navigation";


async function page({ params }: { params: { id: string }}) {
    const { id } = await params
    const product = await fetchProductById(id);

    if (!product) notFound()

    return (
        <>
            <BookDetail book={product} />
        </>
    )
}

export default page
