'use client'

import { State } from '@/app/types/state'
import { Button, Form, Input, Select } from 'antd'
import { useEffect } from 'react'

interface Props {
  initialValues?: Partial<State>
  onSubmit: (values: State) => void
}

export default function StateForm({ initialValues, onSubmit }: Props) {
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
        name="name"
        rules={[{ required: true, message: 'Please enter name' }]}
      >
        <Input placeholder="Enter state name" />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit">
          {initialValues?.id ? 'Update' : 'Save'}
        </Button>
      </Form.Item>
    </Form>
  )
}
