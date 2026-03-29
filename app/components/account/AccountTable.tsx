'use client'

import { Account } from '@/app/types/account'
import { Table, Button, Popconfirm, Tag } from 'antd'

interface Props {
  data: Account[]
  loading: boolean
  total: number
  currentPage: number
  pageSize: number
  onPageChange: (page: number, pageSize: number) => void
  onDelete: (id: string) => void
  onEdit: (id: string) => void
}

export default function AccountTable({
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
      title: 'Account Name',
      dataIndex: 'name',
      render: (text: string) => <Tag color="blue">{text}</Tag>
    },
    { title: 'Email', dataIndex: 'email' },
    { title: 'Mobile', dataIndex: 'mobile' },
    { title: 'Area', dataIndex: 'area' },
    { title: 'Balance', dataIndex: 'balance' },
    { title: 'Balance Type', dataIndex: 'balance_type' },
    { title: 'Address', dataIndex: 'address' },
    {
      title: 'Actions',
      render: (_: any, record: Account) => (
        <>
          <Button type="link" onClick={() => onEdit(record?.id || '')}>
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this account?"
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
