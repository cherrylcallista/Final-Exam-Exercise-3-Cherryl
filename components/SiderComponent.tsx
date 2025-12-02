"use client"
import { useApp } from "@/context/AppContext";
import { Avatar, Button, Divider, Layout, Menu, Typography } from "antd"
import { usePathname, useRouter } from "next/navigation";

function SiderComponent() {
    const router = useRouter()
    const pathname = usePathname()
    const { toggleTheme, userName, isLoggedIn, logout, login } = useApp()

    const items = [
        {
            key: '/dashboard',
            label: 'Dashboard',
        },
        {
            key: '/employees',
            label: 'Employees',
        },
    ];

    return (
        <Layout.Sider>
            <div className="flex flex-col justify-between h-full p-4">
                <div>
                    <div className="flex gap-4 items-center mb-8">
                        <div>
                            <Avatar size="large" />
                        </div>

                        <div className="flex flex-col gap-0">
                            <Typography.Text><span className="font-bold">{ userName || "Guest" }</span></Typography.Text>
                            <Typography.Text><span className="text-xs">{ isLoggedIn ? "Logged In" : "Log In" }</span></Typography.Text>
                        </div>
                    </div>

                    <Divider />

                    <Menu
                        defaultSelectedKeys={[pathname]}
                        mode="inline"
                        items={items}
                        onClick={(e) => router.push(`${e.keyPath}`)}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <Button onClick={toggleTheme} type="default">Change theme</Button>
                    {
                        isLoggedIn ?
                        <Button type="primary" danger onClick={() => logout()}>Log Out</Button>
                        :
                        <Button type="primary" onClick={() => login("Admin User")}>Log In</Button>
                    }
                </div>
            </div>
        </Layout.Sider>
    )
}

export default SiderComponent
