import { Dispatch, SetStateAction } from "react"

type EmployeeType = {
    id: number,
    firstName: string,
    lastName: string,
    email: string,
    company: {
        name: string,
        department: string,
    },
    eyeColor: string,
    phone: string,
    age: number,
    address: {
        address: string,
        postalCode: number,
        city: string
    }
}

type AppContextType = {
    theme: "light" | "dark",
    isLoggedIn: boolean, 
    userName: string | null,
    selectedDepartment: string | null,
    toggleTheme: () => void,
    login: (user: string) => void,
    logout: () => void,
    setSelectedDepartment: Dispatch<SetStateAction<string | null>>,
}

type EditFormValues = {
    firstName: string,
    lastName: string,
    email: string,
    company: {
        name: string,
        department: string,
    },
    eyeColor: string,
    phone: string,
    age: number,
    address: {
        address: string,
        postalCode: number,
        city: string
    },
    companyDepartment: string
}

export type { EmployeeType, AppContextType, EditFormValues }