'use client'

import { ProductGroup } from '@/app/types/product-group'
import { Table, Button, Popconfirm, Tag } from 'antd'

interface Props {
  data: ProductGroup[]
  loading: boolean
  total: number
  currentPage: number
  pageSize: number
  onPageChange: (page: number, pageSize: number) => void
  onDelete: (id: string) => void
  onEdit: (id: string) => void
}

export default function ProductGroupTable({
  data,
  loading,
  total,
  currentPage,
  pageSize,
  onPageChange,
  onDelete,
  onEdit
}: Props) {
  const columns = [
    {
      title: 'Name',
      dataIndex: 'description',
      render: (text: string) => <Tag color="blue">{text}</Tag>
    },
    {
      title: 'Actions',
      render: (_: any, record: ProductGroup) => (
        <>
          <Button type="link" onClick={() => onEdit(record?.id || '')}>
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this product group?"
            onConfirm={() => onDelete(record?.id || '')}
          >
            <Button type="link" danger>
              Delete
            </Button>
          </Popconfirm>
        </>
      )
    }
  ]

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={data}
      loading={loading}
      pagination={{
        current: currentPage,
        pageSize: pageSize,
        total: total,
        onChange: onPageChange
      }}
    />
  )
}
