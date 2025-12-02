import { Avatar, Card, Spin, Typography } from 'antd';
const { Title, Text } = Typography;
import { UserOutlined } from '@ant-design/icons';
import { ProductType } from '@/utils/types';
import { capitalize } from '@/utils/function';

function RandomBook({ book }: { book: ProductType }) {
    return (
        <>
            <Card title="Book of the Day" variant='outlined'>
                {book ? (
                    <div style={{ textAlign: 'center' }}>
                        <Avatar size={64} icon={<UserOutlined />} src={book.thumbnail || "/"} style={{ marginBottom: 16, backgroundColor: "white" }} />
                        <Title level={4}>{book.title}</Title>
                        <Text type="secondary">{book.brand}</Text><br />
                        <Text type="secondary">{ capitalize(book.category) }</Text>
                    </div>
                ) : (
                    <Spin />
                )}
            </Card>
        </>
    )
}

export default RandomBook
