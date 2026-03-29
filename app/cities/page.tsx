'use client'

import { useEffect, useState } from 'react'
import { Typography, Card } from 'antd'
import axiosInstance from '@/app/service/axios'
import { Cities } from '../types/cities'
import CitiesForm from '../components/cities/CitiesForm'
import CitiesTable from '../components/cities/CitiesTable'

const { Title } = Typography

export default function CitiesPage() {
  const [cities, setCities] = useState<Cities[]>([])
  const [initialValues, setInitialValues] = useState<Partial<Cities>>({
    name: '',
    state_id: ''
  })
  const [loading, setLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)
  const [pageSize] = useState(5)
  const [total, setTotal] = useState(0)

  const commonResApi = () => {
    fetchCity(currentPage, pageSize)
    setInitialValues({
      name: '',
      state_id: ''
    })
  }

  const handleAdd = async (values: Omit<Cities, 'id'>) => {
    const newCompany: Cities = {
      ...initialValues,
      ...values
    }

    if (newCompany?.id) {
      await axiosInstance
        .patch(`/cities/${newCompany.id}`, newCompany)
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
        .post('/cities', newCompany)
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
      await axiosInstance.get(`/cities/${id}`).then(res => {
        setInitialValues(res?.data?.data || {})
      })
    } catch (error) {
      console.log('error', error)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await axiosInstance.delete(`/cities/${id}`).then(res => {
        commonResApi()
      })
    } catch (error) {
      console.log('error', error)
    }
  }

  const fetchCity = async (page: number, limit: number) => {
    setLoading(true)
    try {
      await axiosInstance.get(`/cities?offset=${page}&limit=${limit}`).then(res => {
        setCities(res?.data?.data?.cities || [])
        setTotal(res?.data?.data?.total_pages || 0)
        setLoading(false)
      })
    } catch (error) {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCity(currentPage, pageSize)
  }, [currentPage, pageSize])

  return (
    <div className="p-6 space-y-8">
      <Title level={2}>Cities</Title>
      <Card
        title={initialValues?.id ? 'Edit Cities' : 'Create Cities'}
        className="shadow-md rounded-lg"
      >
        <CitiesForm onSubmit={handleAdd} initialValues={initialValues} />
      </Card>

      <Card title="Cities List" className="shadow-md rounded-lg">
        <CitiesTable
          data={cities}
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
