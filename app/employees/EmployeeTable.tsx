"use client"
import { useApp } from '@/context/AppContext';
import { capitalize } from '@/utils/function';
import { EmployeeType } from '@/utils/types'
import { Button, Input, InputRef, Space, Table, Tag, Typography } from 'antd'
import { ColumnFilterItem, FilterConfirmProps, ColumnType , Key } from 'antd/es/table/interface';
import { useEffect, useRef, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import Highlighter from 'react-highlight-words'; 
import { fetchDepartments } from '@/utils/services';

type DataIndex = keyof EmployeeType;

function EmployeeTable({ employees }: { employees: EmployeeType[] }) {
    const { selectedDepartment } = useApp()
    const [searchText, setSearchText] = useState('');
    const [searchedColumn, setSearchedColumn] = useState('');
    const [avaiableCategories, setAvaiableCategories] = useState<ColumnFilterItem[]>([]); 
    const searchInput = useRef<InputRef>(null);

    const handleSearch = (
        selectedKeys: string[],
        confirm: (param?: FilterConfirmProps) => void,
        dataIndex: DataIndex,
    ) => {
        confirm();
        setSearchText(selectedKeys[0]);
        setSearchedColumn(dataIndex as string);
    };

    const handleReset = (clearFilters: () => void) => {
        clearFilters();
        setSearchText('');
    };

    const getColumnSearchProps = (dataIndex: DataIndex): ColumnType<EmployeeType> => ({
        filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }) => (
            <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
                <Input
                    ref={searchInput}
                    placeholder={`Search Name`} 
                    value={selectedKeys[0]}
                    onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
                    onPressEnter={() => handleSearch(selectedKeys as string[], confirm, dataIndex)}
                    style={{ marginBottom: 8, display: 'block' }}
                />
                <Space>
                    <Button type="primary" onClick={() => handleSearch(selectedKeys as string[], confirm, dataIndex)} icon={<SearchOutlined />} size="small" style={{ width: 90 }}>Search</Button>
                    <Button onClick={() => clearFilters && handleReset(clearFilters)} size="small" style={{ width: 90 }}>Reset</Button>
                    <Button type="link" size="small" onClick={() => { close(); }}>Close</Button>
                </Space>
            </div>
        ),
        filterIcon: (filtered: boolean) => (
            <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined }} />
        ),
        onFilter: (value, record) => {
            if (dataIndex === 'firstName' || dataIndex === 'lastName') { // Targeting Name column
                const fullName = `${record.firstName} ${record.lastName}`.toLowerCase();
                return fullName.includes((value as string).toLowerCase());
            }
            return String(record[dataIndex]).toLowerCase().includes((value as string).toLowerCase());
        },
        filterDropdownProps: {
            onOpenChange(open) {
                if (open) {
                    setTimeout(() => searchInput.current?.focus(), 100);
                }
            },
        },
        render: (_, record) => {
            const text = `${record.firstName} ${record.lastName}`;
            return (
                searchedColumn === 'firstName' ? (
                    <Highlighter highlightStyle={{ backgroundColor: '#ffc069', padding: 0 }} searchWords={[searchText]} autoEscape textToHighlight={text} />
                ) : (
                    <Typography.Text>{text}</Typography.Text>
                )
            );
        },
    });

    useEffect(() => {
        const fetchMajors = async () => {
            try {
                const departments: string[] = await fetchDepartments(); 
                
                const filterOptions: ColumnFilterItem[] = departments.map((cat: string) => ({
                    text: capitalize(cat), 
                    value: cat, 
                }));

                setAvaiableCategories(filterOptions);
            } catch (error) {
                console.error("Failed to fetch majors data:", error);
            }
        };
        fetchMajors();
    }, []); 

    const columns = [
        {
            title: 'Name',
            width: "20%",
            dataIndex: 'firstName', 
            ...getColumnSearchProps('firstName' as DataIndex)
        },
        {
            title: 'Email',
            dataIndex: 'email',
            render: (email: string) => (
                <Typography.Text>{ email }</Typography.Text>
            ),
            width: "25%"
        },
        {
            title: 'Company',
            render: (_: string, record: EmployeeType) => {
                if ( !record.company.name ) return <Tag variant="outlined" color="red">N/A</Tag>

                function color() {
                    const presets = [
                        'magenta',
                        'red',
                        'volcano',
                        'orange',
                        'gold',
                        'lime',
                        'green',
                        'cyan',
                        'blue',
                        'geekblue',
                        'purple',
                    ];

                    const randomIndex = Math.floor(Math.random() * presets.length)

                    return presets[randomIndex]
                }

                return <Tag variant="outlined" color={color()}>{ record.company.name }</Tag> 
            }
        },
        {
            title: 'Departments',
            dataIndex: ['company', 'department'] as [ string, string ], 
            filters: avaiableCategories, 
            ...(selectedDepartment && { 
                defaultFilteredValue: [selectedDepartment] 
            }),
            onFilter: (value: boolean | Key, record: EmployeeType) => {
                const filterValue = (value as string).toLowerCase().trim(); 
                const currentDepartment = record.company.department.toLowerCase().trim();
                
                return currentDepartment === filterValue; 
            },
            render: (_: any, record: EmployeeType) => {
                const department = record.company.department;
                
                return (
                    <Typography.Text>{ capitalize(department) }</Typography.Text>
                );
            }
        },
        {
            title: "Actions",
            render: (_: EmployeeType, product: EmployeeType) => (
                <>
                    <Button type="primary" href={`/employees/${product.id}`}>View Details</Button>
                </>
            ),
            width: "20%"
        }
    ];

    return (
        <>
            <Table 
                dataSource={employees} 
                columns={columns} 
                rowKey="id" 
                pagination={{ pageSize: 5 }}
            />
        </>
    )
}

export default EmployeeTable
