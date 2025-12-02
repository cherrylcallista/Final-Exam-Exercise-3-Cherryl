import { fetchUserById } from "@/utils/services"
import { notFound } from "next/navigation";
import EmployeeDetail from "./EmployeeDetail";


async function page({ params }: { params: { id: string }}) {
    const { id } = await params
    const employee = await fetchUserById(id);

    if (!employee) notFound()

    return (
        <>
            <EmployeeDetail employee={employee} />
        </>
    )
}

export default page
