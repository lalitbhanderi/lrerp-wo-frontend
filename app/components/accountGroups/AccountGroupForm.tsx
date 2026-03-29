'use client'

import { ProductGroup } from '@/app/types/product-group'
import { Button, Form, Input, Select } from 'antd'
import { useEffect } from 'react'

const { Option } = Select

interface Props {
  initialValues?: Partial<ProductGroup>
  onSubmit: (values: ProductGroup) => void
}

export default function AccountGroupForm({ initialValues, onSubmit }: Props) {
  const [form] = Form.useForm()

  useEffect(() => {
    form.setFieldsValue(initialValues)
  }, [initialValues])

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={initialValues}
      onFinish={onSubmit}
      className="p-6 bg-white rounded-lg"
    >
      {/* Name */}
      <Form.Item
        label="Name"
        name="description"
        rules={[{ required: true, message: 'Please enter account group' }]}
      >
        <Input placeholder="Enter account group" />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit">
          {initialValues?.id ? 'Update' : 'Save'}
        </Button>
      </Form.Item>
    </Form>
  )
}
