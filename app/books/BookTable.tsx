"use client"
import { useApp } from '@/context/AppContext';
import { capitalize } from '@/utils/function';
import { CategoryType, ProductType } from '@/utils/types'
import { Button, Input, InputRef, Space, Table, Tag, Typography } from 'antd'
import { ColumnFilterItem, FilterConfirmProps, ColumnType , Key } from 'antd/es/table/interface';
import { useEffect, useRef, useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import Highlighter from 'react-highlight-words'; 
import { fetchCategories } from '@/utils/services';

type DataIndex = keyof ProductType;

function BookTable({ products }: { products: ProductType[] }) {
    const { selectedCategory } = useApp()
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

    const getColumnSearchProps = (dataIndex: DataIndex): ColumnType<ProductType> => ({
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
            const fullName = `${record.title}`.toLowerCase();
            return fullName.includes((value as string).toLowerCase());
        },
        filterDropdownProps: {
            onOpenChange(open) {
                if (open) {
                    setTimeout(() => searchInput.current?.focus(), 100);
                }
            },
        },
        render: (_, record) => {
            const text = `${record.title}`;
            return (
                searchedColumn === dataIndex ? (
                    <Highlighter highlightStyle={{ backgroundColor: '#ffc069', padding: 0 }} searchWords={[searchText]} autoEscape textToHighlight={text} />
                ) : (
                    <p>{text}</p>
                )
            );
        },
    });

    useEffect(() => {
    const fetchMajors = async () => {
        try {
            const categories: CategoryType[] = await fetchCategories(); 
            
            const filterOptions: ColumnFilterItem[] = categories.map((cat: CategoryType) => ({
                text: cat.name, // What the user sees in the filter dropdown
                value: cat.slug, // The actual value used in onFilter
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
            title: 'Title',
            dataIndex: 'title',
            width: "30%",
            ...getColumnSearchProps('title' as DataIndex),
            render: (_: ProductType, record: ProductType) => {
                const text = `${record.title}`;
                if (searchedColumn === 'title') {
                   return getColumnSearchProps('title' as DataIndex).render?.(text, record, 0);
                }
                return <p>{text}</p>;
            },
        },
        {
            title: 'Price',
            dataIndex: 'price',
            render: (price: number) => (
                <Typography.Text>${ price }</Typography.Text>
            ),
            width: "15%"
        },
        {
            title: 'Brand',
            dataIndex: 'brand',
            render: (brand: string) => {
                if ( !brand ) return <Tag variant="outlined" color="red">N/A</Tag>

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

                return <Tag variant="outlined" color={color()}>{ brand }</Tag> 
            }
        },
        {
            title: 'Category',
            dataIndex: 'category',
            filters: avaiableCategories, 
            ...(selectedCategory && { 
                defaultFilteredValue: [selectedCategory] 
            }),
            onFilter: (value: boolean | Key, record: ProductType) => {
                const filterValue = value as string; 
                const currentCategory = record.category;
                
                return currentCategory === filterValue;
            },
            render: (category: string) => (
                <Typography.Text>{ capitalize(category) }</Typography.Text>
            )
        },
        {
            title: "Actions",
            render: (_: ProductType, product: ProductType) => (
                <>
                    <Button type="primary" href={`/books/${product.id}`}>View Details</Button>
                </>
            ),
            width: "20%"
        }
    ];

    return (
        <>
            <Table 
                dataSource={products} 
                columns={columns} 
                rowKey="id" 
                pagination={{ pageSize: 5 }}
            />
        </>
    )
}

export default BookTable
