'use client'

import { useEffect, useState } from 'react'
import { Typography, Card } from 'antd'
import axiosInstance from '@/app/service/axios'
import { ProductGroup } from '../types/product-group'
import ProductGroupForm from '../components/productGroup/ProductGroupForm'
import ProductGroupTable from '../components/productGroup/ProductGroupTable'

const { Title } = Typography

export default function ProductCategoryPage() {
  const [productGroup, setProductGroup] = useState<ProductGroup[]>([])
  const [initialValues, setInitialValues] = useState<Partial<ProductGroup>>({
    description: ''
  })

  const [loading, setLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)
  const [pageSize] = useState(5)
  const [total, setTotal] = useState(0)

  const commonResApi = () => {
    fetchProductGroup(currentPage, pageSize)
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
        .patch(`/product-category/${newCompany.id}`, newCompany)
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
        .post('/product-category', newCompany)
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
      await axiosInstance.get(`/product-category/${id}`).then(res => {
        setInitialValues(res?.data?.data || {})
      })
    } catch (error) {
      console.log('error', error)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await axiosInstance.delete(`/product-category/${id}`).then(res => {
        commonResApi()
      })
    } catch (error) {
      console.log('error', error)
    }
  }

  const fetchProductGroup = async (page: number, limit: number) => {
    setLoading(true)
    try {
      await axiosInstance.get(`/product-category?offset=${page}&limit=${limit}`).then(res => {
        setProductGroup(res?.data?.data?.categories || [])
        setTotal(res?.data?.data?.total_pages || 0)
        setLoading(false)
      })
    } catch (error) {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProductGroup(currentPage, pageSize)
  }, [currentPage, pageSize])

  return (
    <div className="p-6 space-y-8">
      <Title level={2}>Product Category</Title>

      <Card
        title={initialValues?.id ? 'Edit Product Category' : 'Create Product Category'}
        className="shadow-md rounded-lg"
      >
        <ProductGroupForm onSubmit={handleAdd} initialValues={initialValues} />
      </Card>

      <Card title="Product Category List" className="shadow-md rounded-lg">
        <ProductGroupTable
          data={productGroup}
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
