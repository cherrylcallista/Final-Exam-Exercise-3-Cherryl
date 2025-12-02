"use client"
import React, { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/navigation';
import {
  Row,
  Col,
  Card,
  Image,
  Typography,
  Descriptions,
  Button,
  Space,
  Modal,
  Form,
  Input,
  InputNumber,
  message,
  Skeleton,
  Tag,
  Divider,
} from 'antd';
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { EditFormValues, ProductType } from '@/utils/types';
import { capitalize } from '@/utils/function';

const { Title, Text } = Typography;

function BookDetailPage({ book }: { book: ProductType }) {
  const router = useRouter();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm<EditFormValues>();
  const [currentBook, setCurrentBook] = useState(book); // Use state to manage local updates

  if (!currentBook) {
    return (
      <div style={{ padding: '24px' }}>
        <Head>
          <title>Loading Book...</title>
        </Head>
        <Skeleton active paragraph={{ rows: 8 }} title />
      </div>
    );
  }

  // --- Handlers ---

  const handleBack = () => {
    router.push('/books'); // Adjust to your main book listing page
  };

  const handleDelete = () => {
    Modal.confirm({
      title: 'Confirm Deletion',
      content: `Are you sure you want to delete "${currentBook.title}"? (This is a local simulation)`,
      okText: 'Delete',
      okType: 'danger',
      onOk() {
        // Local Simulation: In a real app, you would make an API call here.
        message.success(`Book "${currentBook.title}" successfully deleted (Simulated).`);
        router.push('/books'); // Redirect after simulated deletion
      },
    });
  };

  const handleEdit = () => {
    form.setFieldsValue({
      title: currentBook.title,
      description: currentBook.description,
      price: currentBook.price,
      discountPercentage: currentBook.discountPercentage,
      rating: currentBook.rating,
      stock: currentBook.stock,
      brand: currentBook.brand,
      category: currentBook.category,
    });
    setIsModalVisible(true);
  };

  const handleModalSubmit = (values: EditFormValues) => {
    // Local Simulation: Update the local state
    setCurrentBook(prev => ({
      ...prev!,
      ...values,
    }));
    setIsModalVisible(false);
    message.success('Book successfully updated (Simulated).');
    // In a real app: axios.put(`/api/books/${currentBook.id}`, values)...
  };

  // --- Render ---

  // Calculate final price after discount
  const finalPrice = currentBook.price * (1 - currentBook.discountPercentage / 100);

  return (
    <div>
      <Head>
        <title>{currentBook.title} | Book Details</title>
      </Head>

      <Space style={{ marginBottom: 16 }}>
        <Button icon={<ArrowLeftOutlined />} onClick={handleBack}>
          Back
        </Button>
        <Button type="primary" icon={<EditOutlined />} onClick={handleEdit}>
          Edit Book
        </Button>
        <Button type="primary" danger icon={<DeleteOutlined />} onClick={handleDelete}>
          Delete Book
        </Button>
      </Space>

      <Card>
        <Row gutter={[24, 24]}>
          <Col xs={24} md={8} style={{ textAlign: 'center' }}>
            <Image
              src={currentBook.thumbnail}
              alt={currentBook.title}
              width="100%"
              style={{ maxHeight: 400, objectFit: 'contain' }}
              fallback="https://via.placeholder.com/400"
            />
          </Col>
          <Col xs={24} md={16}>
            <Title level={2}>{currentBook.title}</Title>
            <Tag color="blue" style={{ marginBottom: 8 }}>
              { capitalize(currentBook.category) }
            </Tag>

            <Divider />

            <Descriptions bordered column={1} size="small">
              <Descriptions.Item label="Price">
                <Space orientation="vertical" size={2}>
                  <Text delete={currentBook.discountPercentage > 0}>
                    ${currentBook.price.toFixed(2)}
                  </Text>
                  {currentBook.discountPercentage > 0 && (
                    <Text strong type="success">
                      ${finalPrice.toFixed(2)}{' '}
                      <Tag color="green">
                        {currentBook.discountPercentage.toFixed(1)}% OFF
                      </Tag>
                    </Text>
                  )}
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="Rating">
                <Text strong>{currentBook.rating.toFixed(1)} / 5.0</Text>
              </Descriptions.Item>
              <Descriptions.Item label="Stock">
                <Text type={currentBook.stock > 10 ? 'success' : 'warning'}>
                  {currentBook.stock} in stock
                </Text>
              </Descriptions.Item>
              <Descriptions.Item label="Brand">{currentBook.brand || "N/A"}</Descriptions.Item>
            </Descriptions>

            <Divider />

            <Title level={4}>Description</Title>
            <Text>{currentBook.description}</Text>
          </Col>
        </Row>
      </Card>

      {/* Edit Modal Form */}
      <Modal
        title={`Edit: ${currentBook.title}`}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
        afterClose={() => form.resetFields()}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleModalSubmit}
          initialValues={currentBook} 
        >
          <Form.Item
            name="title"
            label="Title"
            rules={[{ required: true, message: 'Please input the book title!' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: 'Please input the description!' }]}
          >
            <Input.TextArea rows={4} />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="price"
                label="Price ($)"
                rules={[{ required: true, type: 'number', min: 0.01 }]}
              >
                <InputNumber min={0.01} step={0.01} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="discountPercentage"
                label="Discount (%)"
                rules={[{ required: true, type: 'number', min: 0, max: 100 }]}
              >
                <InputNumber min={0} max={100} step={0.1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="rating"
                label="Rating (1-5)"
                rules={[{ required: true, type: 'number', min: 1, max: 5 }]}
              >
                <InputNumber min={1} max={5} step={0.1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="stock"
                label="Stock"
                rules={[{ required: true, type: 'number', min: 0 }]}
              >
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="brand" label="Brand">
            <Input />
          </Form.Item>
          <Form.Item name="category" label="Category">
            <Input />
          </Form.Item>
          <Form.Item style={{ textAlign: 'right', marginTop: 24 }}>
            <Space>
              <Button onClick={() => setIsModalVisible(false)}>Cancel</Button>
              <Button type="primary" htmlType="submit">
                Save Changes
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default BookDetailPage;