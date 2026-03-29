'use client'

import { useEffect, useState } from 'react'
import { Typography, Card } from 'antd'
import axiosInstance from '@/app/service/axios'
import { ProductGroup } from '../types/product-group'
import AccountGroupForm from '../components/accountGroups/AccountGroupForm'
import AccountGroupTable from '../components/accountGroups/AccountGroupTable'

const { Title } = Typography

export default function AccountGroupPage() {
  const [accountGroup, setAccountGroup] = useState<ProductGroup[]>([])
  const [initialValues, setInitialValues] = useState<Partial<ProductGroup>>({
    description: ''
  })

  const [loading, setLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)
  const [pageSize] = useState(5)
  const [total, setTotal] = useState(0)

  const commonResApi = () => {
    fetchAccount(currentPage, pageSize)
    setInitialValues({
      description: ''
    })
  }

  const handleAdd = async (values: Omit<ProductGroup, 'id'>) => {
    const newCompany: ProductGroup = {
      ...initialValues,
      ...values,
      company_id: localStorage.getItem('company_data')
        ? JSON.parse(localStorage.getItem('company_data') || '{}')?.id
        : ''
    }

    if (newCompany?.id) {
      await axiosInstance
        .patch(`/product-size/${newCompany.id}`, newCompany)
        .then(response => {
          if (response.data?.status) {
            commonResApi()
          }
        })
        .catch(error => {
          console.log('There was an error updating the company!', error)
        })
    } else {
      await axiosInstance
        .post('/product-size', newCompany)
        .then(response => {
          if (response.data?.status) {
            commonResApi()
          }
        })
        .catch(error => {
          console.log('There was an error creating the company!', error)
        })
    }
  }

  const handleEdit = async (id: string) => {
    try {
      await axiosInstance.get(`/product-size/${id}`).then(res => {
        setInitialValues(res?.data?.data || {})
      })
    } catch (error) {
      console.log('error', error)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await axiosInstance.delete(`/product-size/${id}`).then(res => {
        commonResApi()
      })
    } catch (error) {
      console.log('error', error)
    }
  }

  const fetchAccount = async (page: number, limit: number) => {
    setLoading(true)
    try {
      await axiosInstance.get(`/product-size?offset=${page}&limit=${limit}`).then(res => {
        setAccountGroup(res?.data?.data?.sizes || [])
        setTotal(res?.data?.data?.total_pages || res?.data?.data?.sizes?.length || 0)
        setLoading(false)
      })
    } catch (error) {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAccount(currentPage, pageSize)
  }, [currentPage, pageSize])

  return (
    <div className="p-6 space-y-8">
      <Title level={2}>Product Size</Title>

      <Card
        title={initialValues?.id ? 'Edit Product Size' : 'Create Product Size'}
        className="shadow-md rounded-lg"
      >
        <AccountGroupForm onSubmit={handleAdd} initialValues={initialValues} />
      </Card>

      <Card title="Product Size List" className="shadow-md rounded-lg">
        <AccountGroupTable
          data={accountGroup}
          total={total}
          currentPage={currentPage + 1}
          pageSize={pageSize}
          onPageChange={(page, pageSize) => setCurrentPage(page - 1)}
          onDelete={handleDelete}
          loading={loading}
          onEdit={handleEdit}
        />
      </Card>
    </div>
  )
}

