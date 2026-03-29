'use client'

import axiosInstance from '@/app/service/axios'
import { LockOutlined, MailOutlined, MinusCircleOutlined, PhoneOutlined, PlusOutlined, UserOutlined } from '@ant-design/icons'
import { Button, Card, Collapse, Form, Input, message, Space } from 'antd'
import { useRouter } from 'next/navigation'
import React from 'react'

const { Panel } = Collapse

interface RegisterFormValues {
  name: string
  email: string
  password: string
  phoneNumber: string
  confirmPassword: string
  companies: { name: string; email: string; mobile: string }[]
}

interface Company {
  id: string
  name: string
  financial_years: { start: string; end: string }[]
}

const RegisterForm: React.FC = () => {
  const [form] = Form.useForm()
  const [isLoading, setIsLoading] = React.useState(false)
  const route = useRouter()
  const [companyList, setCompanyList] = React.useState<Company[]>([])
  const [isLogin, setIsLogin] = React.useState(false)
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

  const onFinish = async (values: RegisterFormValues) => {
    try {
      setIsLoading(true)
      await axiosInstance
        .post('/auth/sign-up', {
          name: values.name,
          email: values.email,
          password: values.password,
          confirm_password: values.confirmPassword,
          phoneNumber: values.phoneNumber,
          companies: values?.companies
        })
        .then(res => {
          localStorage.setItem('token', res?.data.data?.access_token)
          getCompanyInfo()
          setIsLoading(false)
          setIsLogin(true)
          message.success('Registration Successful ✅')
        })
    } catch (error) {
      setIsLoading(false)
      console.log(error)
    }
  }

  const onFinishFailed = (errorInfo: any) => {
    console.log('Register Failed:', errorInfo)
  }

  const handleSubmit = () => {
    localStorage.setItem('company_data', JSON.stringify(selectedCompany))
    route.push('/')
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
      <Card className="w-[400px] shadow-lg rounded-2xl">
        <h2 className="text-xl font-semibold text-center mb-6">Register</h2>

        <Form
          form={form}
          name="registerForm"
          layout="vertical"
          initialValues={{
            name: '',
            email: '',
            password: '',
            confirm_password: '',
            mobile: '',
            companies: [{ name: '', email: '', mobile: '' }]
          }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
        >
          <Form.Item
            name="name"
            label="Full Name"
            rules={[{ required: true, message: 'Please enter your name!' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Enter your full name" size="large" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Please enter your email!' },
              { type: 'email', message: 'Invalid email format!' }
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="Enter your email" size="large" />
          </Form.Item>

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

          <Form.Item
            name="confirmPassword"
            label="Confirm Password"
            rules={[
              { required: true, message: 'Please enter your confirm password!' },
              { min: 6, message: 'Confirm password must be at least 6 characters!' }
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Enter your re password"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="phoneNumber"
            label="Phone Number"
            rules={[
              { required: true, message: 'Please enter your phone number!' },
              { pattern: /^[0-9]{10}$/, message: 'Phone number must be 10 digits!' }
            ]}
          >
            <Input prefix={<PhoneOutlined />} placeholder="Enter your phone number" size="large" />
          </Form.Item>

          <Form.List name="companies">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }, index) => (
                  <Space key={key} align="baseline">
                    <Form.Item
                      {...restField}
                      label="Company Name"
                      name={[name, 'name']}
                      rules={[{ required: true, message: 'Please enter company name' }]}
                    >
                      <Input placeholder="Enter company name" />
                    </Form.Item>

                    <Form.Item
                      {...restField}
                      label="Email"
                      name={[name, 'email']}
                      rules={[
                        { required: true, message: 'Please enter email' },
                        { type: 'email', message: 'Enter valid email' }
                      ]}
                    >
                      <Input placeholder="Enter email" />
                    </Form.Item>

                    <Form.Item
                      {...restField}
                      label="Mobile"
                      name={[name, 'mobile']}
                      rules={[
                        { required: true, message: 'Please enter mobile number' },
                        { pattern: /^[0-9]{10}$/, message: 'Enter valid 10-digit mobile' }
                      ]}
                    >
                      <Input placeholder="Enter mobile" maxLength={10} />
                    </Form.Item>

                    {index > 0 && (
                      <Button
                        type="text"
                        danger
                        icon={<MinusCircleOutlined />}
                        onClick={() => remove(name)}
                      />
                    )}
                  </Space>
                ))}

                {/* Add Button */}
                <Form.Item>
                  <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                    Add Company
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List>

          <Form.Item>
            <Button
              loading={isLoading}
              type="primary"
              htmlType="submit"
              block
              size="large"
              className="rounded-lg"
            >
              Register
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default RegisterForm
