'use client'

import axiosInstance from '@/app/service/axios'
import { Typography } from 'antd'
import { useState } from 'react'
import AccountForm from '../components/account/AccountForm'
import { Account, IAccountPage } from '../types/account'

const { Title } = Typography



export default function AccountPage({
  toggleModel,
  initialValues,
  setInitialValues
}: IAccountPage) {
  const [companies, setCompanies] = useState<Account[]>([])

  const [loading, setLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)
  const [pageSize] = useState(5)
  const [total, setTotal] = useState(0)

  const commonResApi = () => {
    // fetchAccount(currentPage, pageSize)
    setInitialValues({
      name: '',
      email: '',
      mobile: '',
      area: '',
      address: '',
      opening_balance: 0,
      balance_type: 'Dr'
    })

    toggleModel?.()
  }

  const handleAdd = async (values: Omit<Account, 'id'>) => {
    const newCompany: Account = {
      ...initialValues,
      ...values,
      company_id: localStorage.getItem('company_data')
        ? JSON.parse(localStorage.getItem('company_data') || '{}')?.id
        : ''
    }

    if (newCompany?.id) {
      await axiosInstance
        .patch(`/account/${newCompany.id}`, newCompany)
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
        .post('/account', newCompany)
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

  // const handleDelete = async (id: string) => {
  //   try {
  //     await axiosInstance.delete(`/account/${id}`).then(res => {
  //       commonResApi()
  //     })
  //   } catch (error) {
  //     console.log('error', error)
  //   }
  // }

  const fetchAccount = async (page: number, limit: number) => {
    setLoading(true)
    try {
      await axiosInstance.get(`/account?offset=${page}&limit=${limit}`).then(res => {
        setCompanies(res?.data?.data?.accounts || [])
        setTotal(res?.data?.data?.total_pages)
        setLoading(false)
      })
    } catch (error) {
      setLoading(false)
    }
  }

  // useEffect(() => {
  //   fetchAccount(currentPage, pageSize)
  // }, [currentPage, pageSize])

  return (
    <div className="p-6 space-y-8">
      {/* <Title level={2}>Account Management</Title> */}

      {/* <Card
        title={initialValues?.id ? 'Update Account' : 'Create Account'}
        className="shadow-md rounded-lg"
      > */}
      <AccountForm onSubmit={handleAdd} initialValues={initialValues} toggleModel={toggleModel} />
      {/* </Card> */}

      {/* <Card title="Account List" className="shadow-md rounded-lg">
        <AccountTable
          data={companies}
          total={total}
          currentPage={currentPage + 1}
          pageSize={pageSize}
          onPageChange={(page, pageSize) => setCurrentPage(page - 1)}
          onDelete={handleDelete}
          loading={loading}
          onEdit={handleEdit}
        />
      </Card> */}
    </div>
  )
}
