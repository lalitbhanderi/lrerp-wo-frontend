'use client'

import { Cities, ProductSubCategory } from '@/app/types/cities'
import { State } from '@/app/types/state'
import { Table, Button, Popconfirm, Tag } from 'antd'

interface Props {
  data: ProductSubCategory[] | any
  loading: boolean
  total: number
  currentPage: number
  pageSize: number
  onPageChange: (page: number, pageSize: number) => void
  onDelete: (id: string) => void
  onEdit: (id: string) => void
}

export default function ProductSubCategoryTable({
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
      title: 'Category',
      dataIndex: 'category_id',
      render: (text: string) => <Tag color="blue">{text}</Tag>
    },
    {
      title: 'Description',
      dataIndex: 'description',
    },
    {
      title: 'Actions',
      render: (_: any, record: State) => (
        <>
          <Button type="link" onClick={() => onEdit(record?.id || '')}>
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this state?"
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
