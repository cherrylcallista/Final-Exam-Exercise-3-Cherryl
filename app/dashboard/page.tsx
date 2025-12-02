import DashboardLayout from "./components/DashboardLayout"
import { fetchDepartments, fetchUSers } from "@/utils/services";
 
async function page() {
    const departments = await fetchDepartments();
    const employees = await fetchUSers();

    return (
        <>
            <DashboardLayout 
                departments={departments}
                employees={employees.users}
            />
        </>
    )
}

export default page
