'use client'

import { useEffect, useState } from 'react'
import { Typography, Card } from 'antd'
import axiosInstance from '@/app/service/axios'
import { State } from '../types/state'
import StateForm from '../components/state/StateForm'
import StateTable from '../components/state/StateTable'

const { Title } = Typography

export default function StatePage() {
  const [state, setState] = useState<State[]>([])
  const [initialValues, setInitialValues] = useState<Partial<State>>({
    name: ''
  })
  const [loading, setLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)
  const [pageSize] = useState(5)
  const [total, setTotal] = useState(0)

  const commonResApi = () => {
    fetchState(currentPage, pageSize)
    setInitialValues({
      name: ''
    })
  }

  const handleAdd = async (values: Omit<State, 'id'>) => {
    const newCompany: State = {
      ...initialValues,
      ...values,
    }

    if (newCompany?.id) {
      await axiosInstance
        .patch(`/states/${newCompany.id}`, newCompany)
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
        .post('/states', newCompany)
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
      await axiosInstance.get(`/states/${id}`).then(res => {
        setInitialValues(res?.data?.data || {})
      })
    } catch (error) {
      console.log('error', error)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await axiosInstance.delete(`/states/${id}`).then(res => {
        commonResApi()
      })
    } catch (error) {
      console.log('error', error)
    }
  }

  const fetchState = async (page: number, limit: number) => {
    setLoading(true)
    try {
      await axiosInstance.get(`/states?offset=${page}&limit=${limit}`).then(res => {
        setState(res?.data?.data?.states || [])
        setTotal(res?.data?.data?.total_pages || 0)
        setLoading(false)
      })
    } catch (error) {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchState(currentPage, pageSize)
  }, [currentPage, pageSize])

  return (
    <div className="p-6 space-y-8">
      <Title level={2}>State</Title>
      <Card
        title={initialValues?.id ? 'Edit State' : 'Create State'}
        className="shadow-md rounded-lg"
      >
        <StateForm onSubmit={handleAdd} initialValues={initialValues} />
      </Card>

      <Card title="State List" className="shadow-md rounded-lg">
        <StateTable
          data={state}
          total={total}
          currentPage={currentPage + 1}
          pageSize={pageSize}
          onPageChange={(page) => setCurrentPage(page - 1)}
          onDelete={handleDelete}
          loading={loading}
          onEdit={handleEdit}
        />
      </Card>
    </div>
  )
}
