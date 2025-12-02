import { fetchUSers } from '@/utils/services'
import EmployeeTable from './EmployeeTable';

async function page() {
    const employees = await fetchUSers();
    
    return (
        <div>
            <EmployeeTable employees={employees.users} />
        </div>
    )
}

export default page
