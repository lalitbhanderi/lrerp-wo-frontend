'use client'

import { Company } from '@/app/types/company'
import { Form, Input, Button } from 'antd'
import { useEffect } from 'react'

interface Props {
  initialValues?: Partial<Company>
  onSubmit: (values: Omit<Company, 'id'>) => void
}

export default function CompanyForm({ initialValues, onSubmit }: Props) {
  const [form] = Form.useForm()

  useEffect(() => {
    form.setFieldsValue(initialValues)
  }, [initialValues])

  return (
    <Form form={form} layout="vertical" initialValues={initialValues} onFinish={onSubmit}>
      <Form.Item
        label="Company Name"
        name="name"
        rules={[{ required: true, message: 'Please enter company name' }]}
      >
        <Input placeholder="Enter company name" />
      </Form.Item>

      <Form.Item
        label="Email"
        name="email"
        rules={[
          { required: true, message: 'Please enter email' },
          { type: 'email', message: 'Enter a valid email' }
        ]}
      >
        <Input placeholder="Enter email" />
      </Form.Item>

      <Form.Item
        label="Username"
        name="username"
        rules={[{ required: true, message: 'Please enter username' }]}
      >
        <Input placeholder="Enter username" />
      </Form.Item>

      <Form.Item
        label="Mobile"
        name="mobile"
        rules={[
          { required: true, message: 'Please enter mobile number' },
          { pattern: /^[0-9]{10}$/, message: 'Enter a valid 10-digit mobile' }
        ]}
      >
        <Input placeholder="Enter mobile number" />
      </Form.Item>

      <Button type="primary" htmlType="submit">
        {initialValues?.id ? 'Update' : 'Save'}
      </Button>
    </Form>
  )
}
