'use client'

import axiosInstance from '@/app/service/axios'
import { LockOutlined, UserOutlined } from '@ant-design/icons'
import { Button, Card, Collapse, Form, Input, message, Space } from 'antd'
import { useRouter } from 'next/navigation'
import React from 'react'

const { Panel } = Collapse

interface Company {
  id: string
  name: string
  financial_years: { start: string; end: string }[]
}

const LoginForm: React.FC = () => {
  const [form] = Form.useForm()
  const [isLoading, setIsLoading] = React.useState(false)
  const route = useRouter()
  const [isLogin, setIsLogin] = React.useState(false)
  const [companyList, setCompanyList] = React.useState<Company[]>([])
  const [selectedCompany, setSelectedCompany] = React.useState<{
    id: string
    start: string
    end: string
  }>({ id: '', start: '', end: '' })

  const getCompanyInfo = async () => {
    await axiosInstance.get('/auth/companies').then(response => {
      setCompanyList(response?.data?.data?.companies)
    })
  }

  const onFinish = async (values: { username: string; password: string }) => {
    try {
      setIsLoading(true)
      await axiosInstance
        .post('/auth/sign-in', {
          username: values?.username,
          password: values?.password
        })
        .then(response => {
          setIsLoading(false)
          localStorage.setItem('token', response?.data.data?.access_token)
          getCompanyInfo()
          setIsLogin(true)
          message.success('Login Successful ✅')
        })
        .catch(error => {
          setIsLoading(false)
          message.error(error.response?.data?.message || 'Login failed ❌')
        })
    } catch (error) {
      setIsLoading(false)
      console.log(error)
    }
  }

  const handleSubmit = () => {
    localStorage.setItem('company_data', JSON.stringify(selectedCompany))
    route.push('/')
  }

  const onFinishFailed = (errorInfo: any) => {
    // message.error('Please check the form again ❌')
  }

  return isLogin ? (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <Card className="w-[350px] shadow-lg rounded-2xl">
        <h2 className="text-xl font-semibold text-center mb-6">Company</h2>
        <Collapse accordion className="p-2">
          {companyList.map(company => (
            <Panel
              header={
                <Space>
                  <b>{company.name}</b>
                </Space>
              }
              key={company.id}
            >
              <ul>
                {company.financial_years?.length > 0 ? (
                  company.financial_years?.map(d => {
                    return (
                      <li
                        key={d.start}
                        onClick={() => {
                          setSelectedCompany({ id: company.id, start: d.start, end: d.end })
                        }}
                        style={
                          selectedCompany?.id === company?.id &&
                          selectedCompany?.start === d?.start &&
                          selectedCompany?.end === d?.end
                            ? { background: '#f0f0f0', margin: '4px', padding: '4px' }
                            : {}
                        }
                      >
                        {d.start} - {d.end}
                      </li>
                    )
                  })
                ) : (
                  <p>No periods available</p>
                )}
              </ul>
            </Panel>
          ))}
        </Collapse>
        <Form.Item>
          <Button
            type="primary"
            disabled={!!!selectedCompany?.id}
            onClick={handleSubmit}
            block
            size="large"
            className="rounded-lg"
          >
            Submit
          </Button>
        </Form.Item>
      </Card>
    </div>
  ) : (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <Card className="w-[350px] shadow-lg rounded-2xl">
        <h2 className="text-xl font-semibold text-center mb-6">Login</h2>
        <Form
          form={form}
          name="loginForm"
          layout="vertical"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
        >
          {/* Email */}
          <Form.Item
            name="username"
            label="Email"
            rules={[
              { required: true, message: 'Please enter your email!' },
              { type: 'email', message: 'Invalid email format!' }
            ]}
          >
            <Input prefix={<UserOutlined />} placeholder="Enter your email" size="large" />
          </Form.Item>

          {/* Password */}
          <Form.Item
            name="password"
            label="Password"
            rules={[
              { required: true, message: 'Please enter your password!' },
              { min: 6, message: 'Password must be at least 6 characters!' }
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Enter your password"
              size="large"
            />
          </Form.Item>

          {/* Submit Button */}
          <Form.Item>
            <Button
              loading={isLoading}
              type="primary"
              htmlType="submit"
              block
              size="large"
              className="rounded-lg"
            >
              Login
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default LoginForm
