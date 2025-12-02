import { Card, Spin, Typography } from 'antd'

function TotalBooks({ totalBooks }: { totalBooks: number }) {
    return (
        <>
            <Card title="Total Books" variant='outlined'>
                {totalBooks ? (
                    <div>
                        <Typography.Text><span className="font-bold text-blue-600 text-2xl">{ totalBooks }</span></Typography.Text>
                    </div>
                ) : (
                    <Spin />
                )}
            </Card>
        </>
    )
}

export default TotalBooks
