"use client"
import { Layout } from "antd"
import { usePathname } from "next/navigation"

function HeaderComponent() {
    const path = usePathname()
    
    function heading() {
        if ( path === "/dashboard" ) {
            return "Dashboard"
        } else if ( path.includes("employees") ) {
            if ( path.split("/")[2] ) {
                return `Employee Details - ID ${ path.split("/")[2] }`
            } else {
                return "Employees"
            }
        }
    }

    return (
        <Layout.Header style={{ marginTop: "1rem" }}>
            <span className="font-bold text-2xl">{ heading() }</span>
        </Layout.Header>
    )
}

export default HeaderComponent
