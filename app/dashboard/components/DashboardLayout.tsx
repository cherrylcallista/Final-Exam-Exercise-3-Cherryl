"use client";
import { useEffect, useState } from 'react';
import { TotalEmployees, RandomEmployee, DepartmentList } from "./exportComponents";
import { EmployeeType } from '@/utils/types';

type DashboardLayoutType = {
    departments: ""[],
    employees: EmployeeType[]
}

function DashboardLayout({ departments, employees }: DashboardLayoutType) {
    const [ randomEmployee, setRandomEmployee ] = useState<EmployeeType>({
        id: 0,
        firstName: "",
        lastName: "",
        email: "",
        company: {
            name: "",
            department: "",
        },
        eyeColor: "",
        phone: "",
        age: 0,
        address: {
            address: "",
            postalCode: 0,
            city: ""
        }
    })

    async function fetchRandomEmployee() {
        const totalRes = await fetch('https://dummyjson.com/users?limit=0');
        const totalData = await totalRes.json();
        const total = totalData.total;

        const randomId = Math.floor(Math.random() * total) + 1;
        const result = await fetch(`https://dummyjson.com/users/${randomId}`);
        const employee = await result.json();
        
        setRandomEmployee(employee)
    }

    useEffect(() => {
        fetchRandomEmployee()
    }, [])
        
    return (
        <div className="grid grid-cols-3 gap-8">
            <TotalEmployees totalBooks={employees.length} />
            <RandomEmployee employee={randomEmployee} />
            <DepartmentList departments={departments} />
        </div>
    )
}

export default DashboardLayout
