// EmployeeDetail.tsx (or EmployeeDetail.js)

"use client";
import React, { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/navigation';
import {
  Row,
  Col,
  Card,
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
  Avatar,
} from 'antd';
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { EditFormValues, EmployeeType } from '@/utils/types';
import { UserOutlined } from '@ant-design/icons';


// Utility function (Kept from original code)
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// --- COMPONENT START ---

const { Title, Text } = Typography;

function EmployeeDetail({ employee }: { employee: EmployeeType }) {
  const router = useRouter();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm<EditFormValues>();
  // Use state to manage local updates
  const [currentEmployee, setCurrentEmployee] = useState<EmployeeType | null>(employee); 

  // Loading/Not Found State (can be improved if `employee` is loaded async)
  if (!currentEmployee) {
    return (
      <div style={{ padding: '24px' }}>
        <Head><title>Loading Employee...</title></Head>
        <Skeleton active paragraph={{ rows: 8 }} title />
      </div>
    );
  }

  // Derived Data
  const fullName = `${currentEmployee.firstName} ${currentEmployee.lastName}`;
  const fullAddress = `${currentEmployee.address.address}, ${currentEmployee.address.city}, ${currentEmployee.address.postalCode}`;

  // --- Handlers ---

  const handleBack = () => {
    router.push('/employees'); // Navigate back to the list
  };

  const handleDelete = () => {
    Modal.confirm({
      title: 'Confirm Deletion',
      content: `Are you sure you want to delete Employee "${fullName}"? (This is a local simulation)`,
      okText: 'Delete',
      okType: 'danger',
      onOk() {
        // Local Simulation: Redirect after deletion
        message.success(`Employee "${fullName}" successfully deleted (Simulated).`);
        router.push('/employees'); 
      },
    });
  };

  const handleEdit = () => {
    // Set initial values, mapping employee state to flat form fields
    form.setFieldsValue({
      firstName: currentEmployee.firstName,
      lastName: currentEmployee.lastName,
      email: currentEmployee.email,
      phone: currentEmployee.phone,
      age: currentEmployee.age,
      companyDepartment: currentEmployee.company.department,
    });
    setIsModalVisible(true);
  };

  const handleModalSubmit = (values: EditFormValues) => {
    // Local Simulation: Update the local state
    setCurrentEmployee((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        phone: values.phone,
        age: values.age,
        company: {
          ...prev.company,
          department: values.companyDepartment,
        }
      };
    });
    setIsModalVisible(false);
    message.success('Employee successfully updated (Simulated).');
  };

  return (
    <div style={{ padding: '24px' }}>
      <Head>
        <title>Employee Details ID {currentEmployee.id}</title>
      </Head>

      {/* Action Buttons */}
      <Space style={{ marginBottom: 16 }}>
        <Button icon={<ArrowLeftOutlined />} onClick={handleBack}>
          Back to Employees
        </Button>
        <Button type="primary" icon={<EditOutlined />} onClick={handleEdit}>
          Edit Employee
        </Button>
        <Button type="primary" danger icon={<DeleteOutlined />} onClick={handleDelete}>
          Delete Employee
        </Button>
      </Space>

      {/* Main Employee Detail Card */}
      <Card>
        <Row gutter={[24, 24]}>
          {/* Left Column: Image */}
          <Col xs={24} md={8} style={{ textAlign: 'center' }}>
            <Avatar
              alt={fullName}
              style={{ objectFit: 'cover', borderRadius: '8px', backgroundColor: employee.eyeColor, width: "10rem", height: "10rem" }}
              icon={<UserOutlined width="20rem" />}
            />
          </Col>
          
          {/* Right Column: Details */}
          <Col xs={24} md={16}>
            <Title level={2}>{fullName}</Title>
            <Tag color="blue" style={{ marginBottom: 8 }}>
              {capitalize(currentEmployee.company.department)} Department 
            </Tag>
            <Text type="secondary"> at {currentEmployee.company.name}</Text>

            <Divider />

            <Descriptions bordered column={1} size="middle" title="Personal Information">
              <Descriptions.Item label="Email">
                <Text copyable>{currentEmployee.email}</Text>
              </Descriptions.Item>
              <Descriptions.Item label="Phone">
                <Text copyable>{currentEmployee.phone}</Text>
              </Descriptions.Item>
              <Descriptions.Item label="Age">
                <Text strong>{currentEmployee.age}</Text>
              </Descriptions.Item>
              <Descriptions.Item label="Address">
                <Text>{fullAddress}</Text>
              </Descriptions.Item>
            </Descriptions>

          </Col>
        </Row>
      </Card>

      {/* Edit Modal Form */}
      <Modal
        title={`Edit: ${fullName}`}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
        afterClose={() => form.resetFields()}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleModalSubmit}
          // initialValues are set dynamically in handleEdit
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="firstName"
                label="First Name"
                rules={[{ required: true, message: 'Please input the first name!' }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="lastName"
                label="Last Name"
                rules={[{ required: true, message: 'Please input the last name!' }]}
              >
                <Input />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, type: 'email', message: 'Please input a valid email!' }]}
          >
            <Input />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="phone"
                label="Phone"
                rules={[{ required: true, message: 'Please input the phone number!' }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="age"
                label="Age"
                rules={[{ required: true, type: 'number', min: 18, max: 100 }]}
              >
                <InputNumber min={18} max={100} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            name="companyDepartment"
            label="Department"
            rules={[{ required: true, message: 'Please input the employee\'s department!' }]}
          >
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

export default EmployeeDetail;