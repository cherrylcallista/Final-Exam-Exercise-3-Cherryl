import { Card, List, Typography } from "antd";
import { BulbOutlined } from "@ant-design/icons"
import { capitalize } from "@/utils/function";

function DepartmentList({ departments }: { departments: string[] }) {
    function displayDepartment(str: string) {
        let result = "";

        str.split(" ").forEach(s => {
            if ( s === "and" ) {
                result += s + ""
            } else {
                result += " " + capitalize(s) + " "
            }
        })

        return result
    }

    return (
        <Card
            title={"List of Departments"}
        >
            <List
                dataSource={departments}            
                pagination={{ 
                    pageSize: 5, 
                    align: "start"
                }}
                renderItem={(item, index) => (
                    <List.Item key={index}>
                        <Typography.Text strong><BulbOutlined /> { displayDepartment(item) }</Typography.Text>
                    </List.Item>
                )}
            />
        </Card>
    )
}

export default DepartmentList
