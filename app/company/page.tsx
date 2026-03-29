'use client'

import { useEffect, useState } from 'react'
import { Typography, Card } from 'antd'
import { Company } from '@/app/types/company'
import CompanyForm from '@/app/components/company/CompanyForm'
import CompanyTable from '@/app/components/company/CompanyTable'
import axiosInstance from '@/app/service/axios'

const { Title } = Typography

export default function CompanyPage() {
  const [companies, setCompanies] = useState<Company[]>([])
  const [initialValues, setInitialValues] = useState<Partial<Company>>({
    name: '',
    email: '',
    username: '',
    mobile: ''
  })

  const [loading, setLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)
  const [pageSize] = useState(5)
  const [total, setTotal] = useState(0)

  const commonResApi = () => {
    fetchCompanies(currentPage, pageSize)
    setInitialValues({
      name: '',
      email: '',
      username: '',
      mobile: ''
    })
  }

  const handleAdd = async (values: Omit<Company, 'id'>) => {
    const newCompany: Company = {
      ...initialValues,
      ...values
    }

    console.log('newCompany', newCompany)

    if (newCompany?.id) {
      await axiosInstance
        .patch(`/company/${newCompany.id}`, newCompany)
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
        .post('/company', newCompany)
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
      await axiosInstance.get(`/company/${id}`).then(res => {
        setInitialValues(res?.data?.data || {})
      })
    } catch (error) {
      console.log('error', error)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await axiosInstance.delete(`/company/${id}`).then(res => {
        commonResApi()
      })
    } catch (error) {
      console.log('error', error)
    }
  }

  const fetchCompanies = async (page: number, limit: number) => {
    setLoading(true)
    try {
      await axiosInstance.get(`/company?offset=${page}&limit=${limit}`).then(res => {
        setCompanies(res?.data?.data?.companies || [])
        setLoading(false)
      })
    } catch (error) {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCompanies(currentPage, pageSize)
  }, [currentPage, pageSize])

  return (
    <div className="p-6 space-y-8">
      <Title level={2}>Company Management</Title>

      <Card
        title={initialValues?.id ? 'Update Company' : 'Create New Company'}
        className="shadow-md rounded-lg"
      >
        <CompanyForm onSubmit={handleAdd} initialValues={initialValues} />
      </Card>

      <Card title="Company List" className="shadow-md rounded-lg">
        <CompanyTable
          data={companies}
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
