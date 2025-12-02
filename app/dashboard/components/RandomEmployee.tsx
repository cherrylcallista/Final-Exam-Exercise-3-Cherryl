import { Avatar, Card, Spin, Typography } from 'antd';
const { Title, Text } = Typography;
import { UserOutlined } from '@ant-design/icons';
import { EmployeeType } from '@/utils/types';

function RandomEmployee({ employee }: { employee: EmployeeType }) {
    return (
        <>
            <Card title="Employee of the Day" variant='outlined'>
                {employee ? (
                    <div style={{ textAlign: 'center' }}>
                        <Avatar size={64} icon={<UserOutlined />} style={{ marginBottom: 16, backgroundColor: employee.eyeColor }} />
                        <Title level={4}>{employee.firstName} {employee.lastName}</Title>
                        <Text type="secondary">{employee.company.name}</Text><br />
                        <Text type="secondary">{ employee.company.department }</Text>
                    </div>
                ) : (
                    <Spin />
                )}
            </Card>
        </>
    )
}

export default RandomEmployee
