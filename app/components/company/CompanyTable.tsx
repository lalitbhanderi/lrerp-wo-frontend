'use client'

import { Table, Button, Popconfirm, Tag } from 'antd'
import { Company } from '@/app/types/company'

interface Props {
  data: Company[]
  loading: boolean
  total: number
  currentPage: number
  pageSize: number
  onPageChange: (page: number, pageSize: number) => void
  onDelete: (id: string) => void
  onEdit: (id: string) => void
}

export default function CompanyTable({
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
      title: 'Company Name',
      dataIndex: 'name',
      render: (text: string) => <Tag color="blue">{text}</Tag>
    },
    { title: 'Email', dataIndex: 'email' },
    { title: 'Username', dataIndex: 'username' },
    { title: 'Mobile', dataIndex: 'mobile' },
    {
      title: 'Actions',
      render: (_: any, record: Company) => (
        <>
          <Button type="link" onClick={() => onEdit(record?.id || '')}>
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this company?"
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
