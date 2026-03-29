'use client'

import axiosInstance from '@/app/service/axios'
import { Account } from '@/app/types/account'
import { Cities } from '@/app/types/cities'
import { State } from '@/app/types/state'
import { Form, Input, InputNumber, Button, Select } from 'antd'
import { useEffect, useState } from 'react'

const { Option } = Select

interface Props {
  initialValues?: Partial<Account>
  onSubmit: (values: Account) => void
  toggleModel?: () => void
}

export default function AccountForm({ initialValues, onSubmit, toggleModel }: Props) {
  const [form] = Form.useForm()
  const [stateOptions, setStateOptions] = useState<[]>([])
  const [citiesOptions, setCitiesOptions] = useState<Cities[]>([])
  const [state_id, setState_id] = useState('')

  const fetchState = async (page: number, limit: number) => {
    await axiosInstance.get(`/states?offset=${page}&limit=${limit}`).then(res => {
      setStateOptions(res?.data?.data?.states || [])
    })
  }

  const fetchCity = async (page: number, limit: number, state_id: string) => {
    await axiosInstance
      .get(`/cities?offset=${page}&limit=${limit}${!!state_id ? `&state=${state_id}` : ''}`)
      .then(res => {
        setCitiesOptions(res?.data?.data?.cities || [])
      })
  }

  useEffect(() => {
    form.setFieldsValue(initialValues)
    setState_id(initialValues?.state_id || '')
  }, [initialValues])

  useEffect(() => {
    fetchState(0, 100)
  }, [])

  useEffect(() => {
    fetchCity(0, 100, state_id)
  }, [state_id])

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
        rules={[{ required: true, message: 'Please enter account holder name' }]}
      >
        <Input placeholder="Enter full name" />
      </Form.Item>

      {/* Email */}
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

      {/* Mobile */}
      <Form.Item
        label="Mobile"
        name="mobile"
        rules={[
          { required: true, message: 'Please enter mobile number' },
          { pattern: /^[0-9]{10}$/, message: 'Enter a valid 10-digit mobile' }
        ]}
      >
        <Input placeholder="Enter mobile number" maxLength={10} />
      </Form.Item>

      {/* Area */}
      <Form.Item
        label="Area"
        name="area"
        // rules={[{ required: true, message: 'Please enter area' }]}
      >
        <Input placeholder="Enter area" />
      </Form.Item>

      {/* Address */}
      <Form.Item
        label="Address"
        name="address_line_1"
        rules={[{ required: true, message: 'Please enter address' }]}
      >
        <Input.TextArea
          rows={3}
          onChange={e => {
            form.setFieldsValue({
              address_line_1: e.target.value
            })
          }}
          value={form.getFieldValue('address_line_1')}
          placeholder="Enter full address"
        />
      </Form.Item>

      <Form.Item
        label="State"
        name="state_id"
        rules={[{ required: true, message: 'Please select state' }]}
      >
        <Select
          onChange={data => {
            form.setFieldsValue({ state_id: data })
            form.setFieldsValue({ city_id: '' })
            setState_id(data)
          }}
          placeholder="Select state"
        >
          {stateOptions?.map((d: State) => {
            return (
              <Option key={d?.id} value={d?.id}>
                {d?.name}
              </Option>
            )
          })}
        </Select>
      </Form.Item>

      <Form.Item
        label="City"
        name="city_id"
        rules={[{ required: true, message: 'Please select city' }]}
      >
        <Select placeholder="Select city">
          {citiesOptions?.map((d: State) => {
            return (
              <Option key={d?.id} value={d?.id}>
                {d?.name}
              </Option>
            )
          })}
        </Select>
      </Form.Item>

      {/* Balance */}
      <Form.Item
        label="Balance"
        name="opening_balance"
        rules={[{ required: true, message: 'Please enter balance' }]}
      >
        <InputNumber min={0} className="w-full" placeholder="Enter balance" />
      </Form.Item>

      {/* Balance Type */}
      <Form.Item
        label="Balance Type"
        name="balance_type"
        rules={[{ required: true, message: 'Please select balance type' }]}
      >
        <Select placeholder="Select balance type">
          <Option value="Dr">Dr</Option>
          <Option value="Cr">Cr</Option>
        </Select>
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit">
          {initialValues?.id ? 'Update' : 'Save'}
        </Button>
        <Button
          onClick={() => {
            toggleModel?.()
          }}
        >
          Cancel
        </Button>
      </Form.Item>
    </Form>
  )
}
