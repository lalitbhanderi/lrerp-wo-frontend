'use client'

import axiosInstance from '@/app/service/axios'
import { Cities } from '@/app/types/cities'
import { State } from '@/app/types/state'
import { Button, Form, Input, Select } from 'antd'
import { useEffect, useState } from 'react'

const { Option } = Select

interface Props {
  initialValues?: Partial<Cities>
  onSubmit: (values: Cities) => void
}

export default function CitiesForm({ initialValues, onSubmit }: Props) {
  const [form] = Form.useForm()
  const [stateOptions, setStateOptions] = useState<[]>([])

  const fetchState = async (page: number, limit: number) => {
    await axiosInstance.get(`/states?offset=${page}&limit=${limit}`).then(res => {
      setStateOptions(res?.data?.data?.states || [])
    })
  }

  useEffect(() => {
    form.setFieldsValue(initialValues)
  }, [initialValues])

  useEffect(() => {
    fetchState(0, 100)
  }, [])

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={initialValues}
      onFinish={onSubmit}
      className="p-6 bg-white rounded-lg"
    >
      <Form.Item  rules={[{ required: true, message: 'Please select state' }]} label="State" name="state_id">
        <Select
          onChange={value => {
            form.setFieldsValue({
              state_id: !!value ? value : ''
            })
          }}
          
          value={form.getFieldValue('state_id')}
        >
          <Option value="">Select State</Option>
          {stateOptions.map((state: State) => (
            <Option key={state?.id} value={state?.id}>
              {state.name}
            </Option>
          ))}
        </Select>
      </Form.Item>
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
