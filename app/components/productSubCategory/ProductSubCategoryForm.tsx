'use client'

import axiosInstance from '@/app/service/axios'
import { ProductSubCategory } from '@/app/types/cities'
import { ProductGroup } from '@/app/types/product-group'
import { State } from '@/app/types/state'
import { Button, Form, Input, Select } from 'antd'
import { useEffect, useState } from 'react'

const { Option } = Select

interface Props {
  initialValues?: Partial<ProductSubCategory>
  onSubmit: (values: ProductSubCategory) => void
}

export default function ProductSubCategoryForm({ initialValues, onSubmit }: Props) {
  const [form] = Form.useForm()
  const [productCategoryOptions, setProductCategoryOptions] = useState<[]>([])

  const fetchProductCategory = async (page: number, limit: number) => {
    await axiosInstance.get(`/product-category?offset=${page}&limit=${limit}`).then(res => {
      setProductCategoryOptions(res?.data?.data?.categories || [])
    })
  }

  useEffect(() => {
    form.setFieldsValue(initialValues)
  }, [initialValues])

  useEffect(() => {
    fetchProductCategory(0, 100)
  }, [])

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={initialValues}
      onFinish={onSubmit}
      className="p-6 bg-white rounded-lg"
    >
      <Form.Item  rules={[{ required: true, message: 'Please select product category' }]} label="Product category" name="category_id">
        <Select
          onChange={value => {
            form.setFieldsValue({
              category_id: !!value ? value : ''
            })
          }}
          
          value={form.getFieldValue('category_id')}
        >
          <Option value="">Select Product Category</Option>
          {productCategoryOptions.map((product: ProductGroup) => (
            <Option key={product?.id} value={product?.id}>
              {product.description}
            </Option>
          ))}
        </Select>
      </Form.Item>
      {/* Name */}
      <Form.Item
        label="Description"
        name="description"
        rules={[{ required: true, message: 'Please enter description' }]}
      >
        <Input placeholder="Enter description" />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit">
          {initialValues?.id ? 'Update' : 'Save'}
        </Button>
      </Form.Item>
    </Form>
  )
}
