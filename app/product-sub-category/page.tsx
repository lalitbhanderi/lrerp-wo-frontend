'use client'

import axiosInstance from '@/app/service/axios'
import { Card, Typography } from 'antd'
import { useEffect, useState } from 'react'
import ProductSubCategoryForm from '../components/productSubCategory/ProductSubCategoryForm'
import ProductSubCategoryTable from '../components/productSubCategory/ProductSubCategoryTable'
import { Cities, ProductSubCategory } from '../types/cities'

const { Title } = Typography

export default function ProductSubCategoryPage() {
  const [productSubCategory, setProductSubCategory] = useState<ProductSubCategory[]>([])
  const [initialValues, setInitialValues] = useState<Partial<ProductSubCategory>>({
    description: '',
    category_id: ''
  })
  const [loading, setLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)
  const [pageSize] = useState(5)
  const [total, setTotal] = useState(0)

  const commonResApi = () => {
    fetchProductSubCategory(currentPage, pageSize)
    setInitialValues({
      description: '',
      category_id: ''
    })
  }

  const handleAdd = async (values: Omit<ProductSubCategory, 'id'>) => {
    const newCompany: ProductSubCategory = {
      ...initialValues,
      ...values,
      company_id: localStorage.getItem('company_data')
        ? JSON.parse(localStorage.getItem('company_data') || '{}')?.id
        : ''
    }

    if (newCompany?.id) {
      await axiosInstance
        .patch(`/product-sub-category/${newCompany.id}`, newCompany)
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
        .post('/product-sub-category', newCompany)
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
      await axiosInstance.get(`/product-sub-category/${id}`).then(res => {
        setInitialValues(res?.data?.data || {})
      })
    } catch (error) {
      console.log('error', error)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await axiosInstance.delete(`/product-sub-category/${id}`).then(res => {
        commonResApi()
      })
    } catch (error) {
      console.log('error', error)
    }
  }

  const fetchProductSubCategory = async (page: number, limit: number) => {
    setLoading(true)
    try {
      await axiosInstance.get(`/product-sub-category?offset=${page}&limit=${limit}`).then(res => {
        setProductSubCategory(res?.data?.data?.sub_categories || [])
        setTotal(res?.data?.data?.total_pages || 0)
        setLoading(false)
      })
    } catch (error) {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProductSubCategory(currentPage, pageSize)
  }, [currentPage, pageSize])
  return (
    <div className="p-6 space-y-8">
      <Title level={2}>Product Sub Category</Title>
      <Card
        title={initialValues?.id ? 'Edit Product Sub Category' : 'Create Product Sub Category'}
        className="shadow-md rounded-lg"
      >
        <ProductSubCategoryForm onSubmit={handleAdd} initialValues={initialValues} />
      </Card>

      <Card title="Product Sub List" className="shadow-md rounded-lg">
        <ProductSubCategoryTable
          data={productSubCategory}
          total={total}
          currentPage={currentPage + 1}
          pageSize={pageSize}
          onPageChange={page => setCurrentPage(page - 1)}
          onDelete={handleDelete}
          loading={loading}
          onEdit={handleEdit}
        />
      </Card>
    </div>
  )
}
