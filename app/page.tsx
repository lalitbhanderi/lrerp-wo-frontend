'use client'
import { DeleteOutlined } from '@ant-design/icons'
import { Form, Input, Select, Button, Checkbox, InputNumber, Table, Tabs, Space, Modal } from 'antd'
import { ColumnsType } from 'antd/es/table'
import { useEffect, useState } from 'react'
import axiosInstance from './service/axios'
import { CheckOutlined } from '@ant-design/icons'
import { GstRow, Product, ProductRow, ProductUnit } from './types/product'
import { IProductStock, ProductGroup } from './types/product-group'
import {
  commissionOnOptions,
  currencyOptions,
  gstRateOptions,
  natureOptions,
  productTypeOptions,
  registerTypeOptions,
  saleOptions
} from './service/string'
import { ProductSubCategory } from './types/cities'
import { removeKeys } from './service/utils'

const { Option } = Select

type NewProductStockRequest = Omit<IProductStock, 'size_id'> & {
  size_id?: string
}

const newRow: ProductRow = {
  id: new Date().getTime(),
  size: '',
  size_id: '',
  barcode: '',
  mrp: 0,
  cost_price: 0,
  purchase_rate: 0,
  remark: '',
  master_pkg_qty: 0,
  content_qty: 0,
  retail_price: 0,
  wholesale_price: 0,
  note_second: '',
  note_one: '',
  rol: 0,
  minimum_qty: 0,
  opening_stock_qty: 0,
  opening_stock_rate: 0,
  sd_percent: 0,
  cd_percent: 0,
  td_percent: 0,
  sch_qty: 0,
  free_qty: 0,
  s_percent: 0,
  pack_dr: 0,
  discount_one_percent: 0,
  discount_two_percent: 0,
  retail_pkg_weight: 0,
  labor_rate: 0,
  scheme_qty: 0,
  scheme_free_qty: 0,
  scheme_free_percent: 0,
  is_active: true
}

const initialValues = {
  register_type: 'Sale',
  product_type: 'Taxable',
  nature: 'Both',
  group_id: '',
  category_id: '',
  sub_category_id: '',
  product_name: '',
  bill_name: '',
  product_unit_id: '',
  rate_per_qty: 1,
  measure_unit: '',
  content_unit_id: '',
  content_unit_qty: 1,
  reorder_level: '',
  gst_slab_percent: '',
  cgst_percent: 0,
  sgst_percent: 0,
  igst_percent: 0,
  hsn_code: '',
  gst_rate_on_job: '',
  vat_free: false,
  vat_percent: '',
  add_tax_percent: '',
  cst_percent: '',
  form_no: '',
  service_tax_percent: '',
  commission_on: 'Quantity',
  commission_rate: 0,
  rate: 0,
  currency: 'INR',
  octroi_rate: '',
  op_stock: '',
  mrp_per_kg: '',
  general_remark: '',
  favorite: false,
  purchase: 'Qty',
  sale: 'Qty',
  unicode_name: '',
  category: ''
}

const initialGstData: GstRow[] = [
  {
    id: 1,
    transaction_type: 'Normal',
    gst_percent: 0,
    cgst_percent: 0,
    sgst_percent: 0,
    igst_percent: 0,
    hsn_sac: ''
  },
  {
    id: 2,
    transaction_type: 'Jobwork',
    gst_percent: 0,
    cgst_percent: 0,
    sgst_percent: 0,
    igst_percent: 0,
    hsn_sac: ''
  },
  {
    id: 3,
    transaction_type: 'Export',
    gst_percent: 0,
    cgst_percent: 0,
    sgst_percent: 0,
    igst_percent: 0,
    hsn_sac: ''
  },
  {
    id: 4,
    transaction_type: 'GarmentsFootwear',
    gst_percent: 0,
    cgst_percent: 0,
    sgst_percent: 0,
    igst_percent: 0,
    gst_inclusive: false,
    sale_value: 0,
    cess_percent: 0
  }
]

const initialSingleProductData = {
  size_id: '',
  opening_stock_qty: 0,
  opening_stock_rate: 0,
  mrp: 0,
  retail_price: 0,
  wholesale_price: 0,
  labor_rate: 0,
  cost_price: 0,
  purchase_rate: 0,
  master_pkg_carton: 0,
  master_pkg_qty: 0,
  master_pkg_mrp: 0,
  master_pkg_weight: 0,
  master_inr_carton: 0,
  master_inr_qty: 0,
  master_inr_mrp: 0,
  master_inr_weight: 0,
  scheme: 0,
  scheme_as_amount: true,
  discount_one_percent: 0,
  discount_one_as_amount: true,
  discount_two_percent: 0,
  discount_two_as_amount: true,
  scheme_qty: 0,
  scheme_free_qty: 0,
  scheme_free_percent: 0,
  retail_pkg_qty: 0,
  retail_pkg_weight: 0,
  rol: 0,
  minimum_qty: 0,
  note_one: '',
  note_second: '',
  remark: ''
}

export default function CreateProductForm({
  mode = 'add',
  slug,
  toggleModel
}: {
  mode: string
  slug: string
  toggleModel: () => void
}) {
  const [form] = Form.useForm()
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [productSize, setProductSize] = useState<ProductGroup[]>([])
  const [dataSource, setDataSource] = useState<ProductRow[]>([newRow])
  const [gstData, setGstData] = useState<GstRow[]>(initialGstData)
  const [category_id, setCategory_id] = useState<string>('')

  const [productUnitOptions, setProductUnitOptions] = useState<ProductUnit[]>([])
  const [productCategoryOptions, setProductCategoryOptions] = useState<ProductGroup[]>([])
  const [productSubCategoryOptions, setProductSubCategoryOptions] = useState<ProductSubCategory[]>(
    []
  )
  const [productGroupOptions, setProductGroupOptions] = useState<ProductGroup[]>([])

  const [selectSize, setSelectSize] = useState<{
    id: string | number
    size: string
    newId?: string
  }>({
    id: '',
    size: '',
    newId: ''
  })
  const [splitByProduct, setSplitByProduct] = useState(false)
  const [splitByProductValue, setSplitByProductValue] =
    useState<NewProductStockRequest>(initialSingleProductData)

  const toggleSizeModal = () => {
    setIsModalOpen(!isModalOpen)
  }

  const handleSingleProductChange = (
    field: keyof NewProductStockRequest,
    value: number | string | boolean | null
  ) => {
    setSplitByProductValue({ ...splitByProductValue, [field]: value })
  }

  const handleClear = () => {
    setDataSource([newRow])
    setGstData(initialGstData)
    form.setFieldsValue(initialValues)
    toggleModel()
  }

  const getProductUnit = async () => {
    await axiosInstance.get('/product-unit-of-measurement').then(res => {
      setProductUnitOptions(res?.data?.data?.categories)
    })
  }

  const fetchProductCategory = async (page: number, limit: number) => {
    await axiosInstance.get(`/product-category?offset=${page}&limit=${limit}`).then(res => {
      setProductCategoryOptions(res?.data?.data?.categories || [])
    })
  }

  const fetchProductSubCategory = async (page: number, limit: number, category_id: string) => {
    await axiosInstance
      .get(
        `/product-sub-category?offset=${page}&limit=${limit}${
          !!category_id ? `&category=${category_id}` : ''
        }`
      )
      .then(res => {
        setProductSubCategoryOptions(res?.data?.data?.sub_categories || [])
      })
  }

  const fetchProductGroup = async (page: number, limit: number) => {
    await axiosInstance.get(`/product-group?offset=${page}&limit=${limit}`).then(res => {
      setProductGroupOptions(res?.data?.data?.groups || [])
    })
  }

  const handleOk = () => {
    const newData = dataSource.map(row =>
      row.id === selectSize?.id
        ? {
            ...row,
            size: selectSize?.size,
            size_id: selectSize?.newId + '',
            barcode: selectSize?.newId + ''
          }
        : row
    )
    setDataSource(newData)
    setIsModalOpen(false)
  }

  const handleInputChange = (key: string | number, field: keyof ProductRow, value: any) => {
    const newData = dataSource.map(row => (row.id === key ? { ...row, [field]: value } : row))
    setDataSource(newData)
  }

  const handleAddRow = () => {
    setDataSource([...dataSource, newRow])
  }

  const handleRemoveRow = (key: string | number) => {
    setDataSource(dataSource.filter(row => row.id !== key))
  }

  const columns: ColumnsType<ProductRow> = [
    {
      key: 'size',
      title: 'Size',
      dataIndex: 'size',
      render: (_, record) => (
        <Input
          value={record.size}
          onClick={() => {
            toggleSizeModal()
            setSelectSize({
              ...selectSize,
              id: record.id,
              size: record?.size || '',
              newId: typeof record.id === 'string' ? record.id : ''
            })
          }}
        />
      )
    },
    {
      key: 'barcode',
      title: 'Ready Barcode',
      dataIndex: 'barcode',
      render: (_, record) => (
        <Input
          value={record.size_id}
          onChange={e => handleInputChange(record.id, 'barcode', e.target.value)}
        />
      )
    },
    {
      key: 'mrp',
      title: 'MRP',
      dataIndex: 'mrp',
      render: (_, record) => (
        <InputNumber
          value={record.mrp}
          min={0}
          onChange={e => handleInputChange(record.id, 'mrp', Number(e))}
        />
      )
    },
    {
      key: 'retail_price',
      title: 'Retail Price',
      dataIndex: 'retail_price',
      render: (_, record) => (
        <InputNumber
          value={record?.retail_price}
          onChange={e => handleInputChange(record.id, 'retail_price', e)}
        />
      )
    },
    {
      key: 'wholesale_price',
      title: '2nd Rate',
      dataIndex: 'wholesale_price',
      render: (_, record) => (
        <InputNumber
          value={record.wholesale_price}
          onChange={e => handleInputChange(record.id, 'wholesale_price', e)}
        />
      )
    },
    {
      key: 'cost_price',
      title: 'Cost Price',
      dataIndex: 'cost_price',
      render: (_, record) => (
        <InputNumber
          value={record.cost_price}
          onChange={e => handleInputChange(record.id, 'cost_price', e)}
        />
      )
    },
    {
      key: 'purchase_rate',
      title: 'Purch. Rate',
      dataIndex: 'purchase_rate',
      render: (_, record) => (
        <InputNumber
          value={record.purchase_rate}
          onChange={e => handleInputChange(record.id, 'purchase_rate', e)}
        />
      )
    },
    {
      key: 'master_pkg_qty',
      title: 'Master Pkg. Qty',
      dataIndex: 'master_pkg_qty',
      render: (_, record) => (
        <InputNumber
          value={record.master_pkg_qty}
          onChange={e => handleInputChange(record.id, 'master_pkg_qty', e)}
        />
      )
    },
    {
      key: 'content_qty',
      title: 'Content Qty',
      dataIndex: 'content_qty',
      render: (_, record) => (
        <InputNumber
          value={record.content_qty}
          onChange={e => handleInputChange(record.id, 'content_qty', e)}
        />
      )
    },
    {
      key: 'remark',
      title: 'Remark',
      dataIndex: 'remark',
      render: (_, record) => (
        <Input
          value={record.remark}
          onChange={e => handleInputChange(record.id, 'remark', e?.target.value)}
        />
      )
    },
    {
      key: 'opening_stock_qty',
      title: 'Opening Stock',
      dataIndex: 'opening_stock_qty',
      render: (_, record) => (
        <InputNumber
          value={record.opening_stock_qty}
          onChange={e => handleInputChange(record.id, 'opening_stock_qty', e)}
        />
      )
    },
    {
      key: 'opening_stock_rate',
      title: 'Opening Rate',
      dataIndex: 'opening_stock_rate',
      render: (_, record) => (
        <InputNumber
          value={record.opening_stock_rate}
          onChange={e => handleInputChange(record.id, 'opening_stock_rate', e)}
        />
      )
    },
    {
      key: 'note_one',
      title: 'Note 2',
      dataIndex: 'note_second',
      render: (_, record) => (
        <Input
          value={record.note_second}
          onChange={e => handleInputChange(record.id, 'note_second', e?.target.value)}
        />
      )
    },
    {
      key: 'note_second',
      title: 'ROL',
      dataIndex: 'rol',
      render: (_, record) => (
        <InputNumber value={record.rol} onChange={e => handleInputChange(record.id, 'rol', e)} />
      )
    },
    {
      key: 'minimum_qty',
      title: 'MOL',
      dataIndex: 'minimum_qty',
      render: (_, record) => (
        <InputNumber
          value={record.minimum_qty}
          onChange={e => handleInputChange(record.id, 'minimum_qty', e)}
        />
      )
    },
    {
      key: 'discount_one_percent',
      title: 'Disc1 %',
      dataIndex: 'discount_one_percent',
      render: (_, record) => (
        <InputNumber
          max={100}
          value={record.discount_one_percent}
          onChange={e => handleInputChange(record.id, 'discount_one_percent', e)}
        />
      )
    },
    {
      key: 'discount_two_percent',
      title: 'Disc2 %',
      dataIndex: 'discount_two_percent',
      render: (_, record) => (
        <InputNumber
          max={100}
          value={record.discount_two_percent}
          onChange={e => handleInputChange(record.id, 'discount_two_percent', e)}
        />
      )
    },
    {
      key: 'retail_pkg_weight',
      title: 'Retail weight',
      dataIndex: 'retail_pkg_weight',
      render: (_, record) => (
        <InputNumber
          value={record.retail_pkg_weight}
          onChange={e => handleInputChange(record.id, 'retail_pkg_weight', e)}
        />
      )
    },
    {
      key: 'labor_rate',
      title: 'Labor rate',
      dataIndex: 'labor_rate',
      render: (_, record) => (
        <InputNumber
          value={record.labor_rate}
          onChange={e => handleInputChange(record.id, 'labor_rate', e)}
        />
      )
    },
    {
      key: 'scheme_qty',
      title: 'Scheme Qty',
      dataIndex: 'scheme_qty',
      render: (_, record) => (
        <InputNumber
          value={record.scheme_qty}
          onChange={e => handleInputChange(record.id, 'scheme_qty', e)}
        />
      )
    },
    {
      key: 'scheme_free_qty',
      title: 'Free Qty',
      dataIndex: 'scheme_free_qty',
      render: (_, record) => (
        <InputNumber
          value={record.scheme_free_qty}
          onChange={e => handleInputChange(record.id, 'scheme_free_qty', e)}
        />
      )
    },
    {
      key: 'scheme_free_percent',
      title: 'Free %',
      dataIndex: 'scheme_free_percent',
      render: (_, record) => (
        <InputNumber
          value={record.scheme_free_percent}
          onChange={e => handleInputChange(record.id, 'scheme_free_percent', e)}
        />
      )
    },
    {
      key: 'is_active',
      title: 'Hide',
      dataIndex: 'is_active',
      render: (_, record) => (
        <Checkbox
          value={!record.is_active}
          onChange={value => handleInputChange(record.id, 'is_active', value)}
        />
      )
    },
    // {
    //   title: 'SD %',
    //   dataIndex: 'sd_percent',
    //   render: (_, record) => (
    //     <InputNumber
    //       value={record.sd_percent}
    //       onChange={e => handleInputChange(record.id, 'sd_percent', e)}
    //     />
    //   )
    // },
    // {
    //   title: 'CD %',
    //   dataIndex: 'cd_percent',
    //   render: (_, record) => (
    //     <InputNumber
    //       value={record.cd_percent}
    //       onChange={e => handleInputChange(record.id, 'cd_percent', e)}
    //     />
    //   )
    // },
    // {
    //   title: 'TD %',
    //   dataIndex: 'td_percent',
    //   render: (_, record) => (
    //     <InputNumber
    //       value={record.td_percent}
    //       onChange={e => handleInputChange(record.id, 'td_percent', e)}
    //     />
    //   )
    // },
    // {
    //   title: 'Sch Qty',
    //   dataIndex: 'sch_qty',
    //   render: (_, record) => (
    //     <InputNumber
    //       value={record.sch_qty}
    //       onChange={e => handleInputChange(record.id, 'sch_qty', e)}
    //     />
    //   )
    // },
    // {
    //   title: 'Free Qty',
    //   dataIndex: 'free_qty',
    //   render: (_, record) => (
    //     <InputNumber
    //       value={record.free_qty}
    //       onChange={e => handleInputChange(record.id, 'free_qty', e)}
    //     />
    //   )
    // },
    // {
    //   title: 'S %',
    //   dataIndex: 's_percent',
    //   render: (_, record) => (
    //     <InputNumber
    //       value={record.s_percent}
    //       onChange={e => handleInputChange(record.id, 's_percent', e)}
    //     />
    //   )
    // },
    // {
    //   title: 'Pack Dr',
    //   dataIndex: 'pack_dr',
    //   render: (_, record) => (
    //     <InputNumber
    //       value={record.pack_dr}
    //       onChange={e => handleInputChange(record.id, 'pack_dr', e)}
    //     />
    //   )
    // },
    {
      key: 'action',
      title: 'Action',
      render: (_, record) => (
        <Button danger icon={<DeleteOutlined />} onClick={() => handleRemoveRow(record.id)} />
      )
    }
  ]
  const gstColumns: ColumnsType<GstRow> = [
    { title: 'GST Type', dataIndex: 'transaction_type', key: 'transaction_type' },
    {
      title: 'GST Rate',
      dataIndex: 'gst_percent',
      key: 'gst_percent',
      render: (_: any, record: any) => (
        <Select
          value={
            typeof record?.gst_percent === 'string' && !!record?.gst_percent
              ? gstRateOptions?.find(
                  d => d?.value === Number((+record?.gst_percent || 0)?.toFixed(0))
                )?.label
              : record?.gst_percent
          }
          style={{ width: 120 }}
          onChange={value => handleChange(value, record.id, 'gst_percent')}
        >
          {gstRateOptions?.map(d => {
            return <Option value={d?.value}>{d?.label}</Option>
          })}
        </Select>
      )
    },
    {
      title: 'CGST',
      dataIndex: 'cgst_percent',
      key: 'cgst_percent',
      render: (_: any, record: any) => (
        <InputNumber
          type="number"
          min={0}
          value={record.cgst_percent}
          onChange={e => handleChange(e, record.id, 'cgst_percent')}
        />
      )
    },
    {
      title: 'SGST/UTGST',
      dataIndex: 'sgst_percent',
      key: 'sgst_percent',
      render: (_: any, record: any) => (
        <InputNumber
          min={0}
          type="number"
          value={record.sgst_percent}
          onChange={e => handleChange(e, record.id, 'sgst_percent')}
        />
      )
    },
    {
      title: 'IGST',
      dataIndex: 'igst_percent',
      key: 'igst_percent',
      render: (_: any, record: any) => (
        <InputNumber
          min={0}
          type="number"
          value={record.igst_percent}
          onChange={e => handleChange(e, record.id, 'igst_percent')}
        />
      )
    },
    {
      title: 'HSN/SAC',
      dataIndex: 'hsn_sac',
      key: 'hsn_sac',
      render: (_: any, record: any) =>
        record?.transaction_type !== 'GarmentsFootwear' && (
          <Input
            value={record.hsn_sac}
            onChange={e => handleChange(e?.target?.value, record.id, 'hsn_sac')}
          />
        )
    },
    {
      title: <CheckOutlined />,
      dataIndex: 'gst_inclusive',
      key: 'gst_inclusive',
      render: (_: any, record: any) =>
        record?.transaction_type === 'GarmentsFootwear' && (
          <Checkbox
            onChange={e => handleChange(e.target.checked, record.id, 'gst_inclusive')}
            name="favorite"
            checked={record.gst_inclusive}
          ></Checkbox>
        )
    },
    {
      title: 'Sale Value per piece',
      dataIndex: 'sale_value',
      key: 'sale_value',
      render: (_: any, record: any) =>
        record?.transaction_type === 'GarmentsFootwear' && (
          <InputNumber
            min={0}
            value={record.sale_value}
            onChange={e => handleChange(e, record.id, 'sale_value')}
          />
        )
    }
  ]

  const handleChange = (
    value: string | boolean | number,
    id: string | number,
    column: keyof GstRow
  ) => {
    const newData = gstData.map(row =>
      row.id === id
        ? {
            ...row,
            [column]: value,
            ...(column === 'gst_percent' && {
              cgst_percent: value === 0 ? value : +value / 2,
              sgst_percent: value === 0 ? value : +value / 2,
              igst_percent: +value
            })
          }
        : row
    )
    setGstData(newData)
  }

  const onFinish = async (values: Product) => {
    try {
      let data: Record<string, any> = {}

      Object.keys(values).forEach(key => {
        data[key] = (values as Record<string, any>)[key] ?? ''
      })

      const updatedData = {
        ...data,
        product_sizes: !splitByProduct
          ? [removeKeys(splitByProductValue as any, ['size_id'] as any)]
          : dataSource
              ?.filter(d => !!d?.size_id)
              ?.map(d => {
                const copy = { ...d } as any
                if (typeof copy?.id === 'number') {
                  delete copy.id
                }
                return copy
              }),
        product_gst: gstData
          ?.map((d: GstRow) => {
            if (typeof d?.id === 'number') {
              return {
                transaction_type: d?.transaction_type,
                gst_percent: d?.gst_percent,
                cgst_percent: d?.cgst_percent,
                sgst_percent: d?.sgst_percent,
                igst_percent: d?.igst_percent,
                hsn_sac: d?.hsn_sac,
                gst_inclusive: d?.gst_inclusive,
                sale_value: +(d?.sale_value ?? 0),
                cess_percent: +(d?.cess_percent ?? 0)
              }
            }
            return {
              ...d,
              sale_value: +(d?.sale_value ?? 0),
              cess_percent: +(d?.cess_percent ?? 0),
              transaction_type: d?.transaction_type,
              gst_percent: Number(d?.gst_percent)?.toFixed(0),
              cgst_percent: Number(d?.cgst_percent)?.toFixed(0),
              sgst_percent: Number(d?.sgst_percent)?.toFixed(0),
              igst_percent: Number(d?.igst_percent)?.toFixed(0)
            }
          })
          ?.map(d => ({
            ...d,
            gst_percent: Number(d?.gst_percent),
            cgst_percent: Number(d?.cgst_percent),
            sgst_percent: Number(d?.sgst_percent),
            igst_percent: Number(d?.igst_percent)
          })),
        company_id: localStorage.getItem('company_data')
          ? JSON.parse(localStorage.getItem('company_data') || '{}')?.id
          : ''
      }

      setIsLoading(true)
      if (mode === 'add') {
        await axiosInstance
          .post('/product', updatedData)
          .then(response => {
            toggleModel()
            setIsLoading(false)
          })
          .catch(error => {
            setIsLoading(false)
          })
      } else if (!!slug) {
        await axiosInstance
          .patch('/product/' + slug, updatedData)
          .then(response => {
            toggleModel()
            setIsLoading(false)
          })
          .catch(error => {
            setIsLoading(false)
          })
      }
    } catch (error) {
      setIsLoading(false)
      console.log(error)
    }
  }

  const fetchProductSize = async (page: number, limit: number) => {
    await axiosInstance.get(`/product-size?offset=${page}&limit=${limit}`).then(res => {
      setProductSize(res?.data?.data?.sizes || [])
    })
  }

  const getProductDetails = async (slug: string) => {
    await axiosInstance.get(`/product/${slug}`).then(res => {
      form.setFieldsValue({ ...initialValues, ...res?.data?.data })
      setGstData(res?.data?.data?.product_gst)
      setSplitByProduct(res?.data?.data?.split_product_by_sizewise)
      setDataSource(
        res?.data?.data?.product_sizes?.length > 0
          ? res?.data?.data?.product_sizes?.map((d: any) => ({
              ...d,
              size: d?.size?.description,
              size_id: d?.size?.size_id
            }))
          : [newRow]
      )
    })
  }

  useEffect(() => {
    if (mode === 'edit' && !!slug) {
      getProductDetails(slug)
    }
  }, [mode])

  useEffect(() => {
    fetchProductSize(1, 100)
    fetchProductCategory(1, 100)
    fetchProductGroup(1, 100)
    getProductUnit()
  }, [])

  useEffect(() => {
    fetchProductSubCategory(1, 100, category_id)
  }, [category_id])

  return (
    <div className="p-6 bg-white rounded-2xl">
      <Form form={form} initialValues={initialValues} onFinish={onFinish} layout="vertical">
        <div className="grid grid-cols-3 gap-4">
          <Form.Item label="Register" name="register_type">
            <Select
              onChange={value => {
                form.setFieldsValue({
                  register_type: !!value ? value : ''
                })
              }}
              value={form.getFieldValue('register_type')}
            >
              {registerTypeOptions?.map(d => {
                return <Option value={d}>{d}</Option>
              })}
            </Select>
          </Form.Item>

          <Form.Item label="Type" name="product_type">
            <Select
              onChange={value => {
                form.setFieldsValue({
                  product_type: !!value ? value : ''
                })
              }}
              value={form.getFieldValue('product_type')}
            >
              {productTypeOptions?.map(d => {
                return <Option value={d}>{d}</Option>
              })}
            </Select>
          </Form.Item>

          <Form.Item label="Nature" name="nature">
            <Select
              onChange={value => {
                form.setFieldsValue({
                  nature: !!value ? value : ''
                })
              }}
              value={form.getFieldValue('nature')}
            >
              {natureOptions?.map(d => {
                return <Option value={d}>{d}</Option>
              })}
            </Select>
          </Form.Item>

          <Form.Item label="Product Group" name="group_id">
            <Select
              onChange={value => {
                form.setFieldsValue({
                  group_id: !!value ? value : ''
                })
              }}
              value={form.getFieldValue('group_id')}
            >
              {productGroupOptions?.map((d: ProductGroup) => {
                return <Option value={d?.id}>{d?.description}</Option>
              })}
            </Select>
          </Form.Item>
          <Form.Item label="Category" name="category_id">
            <Select
              onChange={value => {
                form.setFieldsValue({
                  category_id: !!value ? value : ''
                })
                setCategory_id(value)

                form.setFieldsValue({
                  sub_category_id: ''
                })
              }}
              value={form.getFieldValue('category_id')}
            >
              {productCategoryOptions?.map((d: ProductGroup) => {
                return <Option value={d?.id}>{d?.description}</Option>
              })}
            </Select>
          </Form.Item>
          <Form.Item label="Sub Category" name="sub_category_id">
            <Select
              onChange={value => {
                form.setFieldsValue({
                  sub_category_id: !!value ? value : ''
                })
              }}
              value={form.getFieldValue('sub_category_id')}
            >
              {productSubCategoryOptions?.map((d: ProductSubCategory) => {
                return <Option value={d?.id}>{d?.description}</Option>
              })}
            </Select>
          </Form.Item>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Form.Item
            label="Name"
            rules={[{ required: true, message: 'Please enter name' }]}
            name="product_name"
          >
            <Input
              onChange={e => {
                form.setFieldsValue({
                  product_name: e?.target?.value
                })
              }}
              value={form.getFieldValue('product_name')}
            />
          </Form.Item>
          <Form.Item label="Bill Name" name="bill_name">
            <Input
              onChange={e => {
                form.setFieldsValue({
                  bill_name: e?.target?.value
                })
              }}
              value={form.getFieldValue('bill_name')}
            />
          </Form.Item>
          <Form.Item label="Unicode Name" name="unicode_name">
            <Input
              onChange={e => {
                form.setFieldsValue({
                  unicode_name: e?.target?.value
                })
              }}
              value={form.getFieldValue('unicode_name')}
            />
          </Form.Item>
        </div>

        {/* GST Table */}
        <h3 className="font-semibold mt-6 mb-2 text-green-700">Goods and Service Tax (GST)</h3>

        <Form.Item shouldUpdate>
          {() => (
            <>
              <Table
                columns={gstColumns}
                dataSource={gstData?.map((d, i) => ({ ...d, key: i }))}
                pagination={false}
                bordered
                size="small"
              />

              <Form.Item label="Cess Rate" name="cess_percent">
                <InputNumber
                  min={0}
                  value={Number(gstData?.at(-1)?.cess_percent) || 0}
                  onChange={e => {
                    handleChange(e as number, gstData?.at(-1)?.id || '', 'cess_percent')
                  }}
                />
              </Form.Item>
            </>
          )}
        </Form.Item>

        <div className="p-6 bg-white rounded-2xl shadow-md">
          <div className="grid grid-cols-2 gap-4">
            <Form.Item label="Product Unit" name="product_unit_id">
              <Select
                onChange={value => {
                  form.setFieldsValue({
                    product_unit_id: !!value ? value : ''
                  })
                }}
                value={form.getFieldValue('product_unit_id')}
              >
                {productUnitOptions?.map(d => {
                  return <Option value={d?.id}>{d?.description}</Option>
                })}
              </Select>
            </Form.Item>
            <Form.Item label="Rate Per Qty" name="rate_per_qty">
              <InputNumber
                onChange={e => {
                  form.setFieldsValue({
                    rate_per_qty: e
                  })
                }}
                value={form.getFieldValue('rate_per_qty')}
              />
            </Form.Item>
            <Form.Item label="Content Unit" name="content_unit_id">
              <Select
                onChange={value => {
                  form.setFieldsValue({
                    content_unit_id: !!value ? value : ''
                  })
                }}
                value={form.getFieldValue('content_unit_id')}
              >
                {productUnitOptions?.map(d => {
                  return <Option value={d?.id}>{d?.description}</Option>
                })}
              </Select>
            </Form.Item>
            <Form.Item label="In Qty" name="content_unit_qty">
              <InputNumber onChange={e => form.setFieldsValue({ content_unit_qty: e })} min={0} />
            </Form.Item>
          </div>

          <div className="col-span-2 text-center text-gray-600 font-semibold">
            (Calculation of Rate with Column In)
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Form.Item label="Purchase" name="purchase">
              <Select
                onChange={value => {
                  form.setFieldsValue({
                    purchase: !!value ? value : ''
                  })
                }}
                value={form.getFieldValue('purchase')}
              >
                {saleOptions?.map(d => {
                  return <Option value={d}>{d}</Option>
                })}
              </Select>
            </Form.Item>

            <Form.Item label="Sale" name="sale">
              <Select
                onChange={value => {
                  form.setFieldsValue({
                    sale: !!value ? value : ''
                  })
                }}
                value={form.getFieldValue('sale')}
              >
                {saleOptions?.map(d => {
                  return <Option value={d}>{d}</Option>
                })}
              </Select>
            </Form.Item>

            <Form.Item label="Rate" name="rate">
              <InputNumber
                min={0}
                type="number"
                onChange={e => {
                  form.setFieldsValue({
                    rate: e
                  })
                }}
                value={form.getFieldValue('rate')}
              />
            </Form.Item>

            <Form.Item label="Currency" name="currency">
              <Select
                onChange={value => {
                  form.setFieldsValue({
                    currency: !!value ? value : ''
                  })
                }}
                value={form.getFieldValue('currency')}
              >
                {currencyOptions?.map(d => {
                  return <Option value={d}>{d}</Option>
                })}
              </Select>
            </Form.Item>

            <Form.Item label="Commission on" name="commission_on">
              <Select
                onChange={value => {
                  form.setFieldsValue({
                    commission_on: !!value ? value : ''
                  })
                }}
                value={form.getFieldValue('commission_on')}
              >
                {commissionOnOptions?.map(d => {
                  return <Option value={d}>{d}</Option>
                })}
              </Select>
            </Form.Item>
          </div>
        </div>

        <Form.Item label="General Remark" name="general_remark" className="mt-4">
          <Input.TextArea
            rows={2}
            onChange={e => {
              form.setFieldsValue({
                general_remark: e?.target?.value
              })
            }}
            value={form.getFieldValue('general_remark')}
          />
        </Form.Item>

        <div>
          <Space style={{ marginBottom: 16 }}>
            <Form.Item label="" name="split_product_by_sizewise" className="mt-4">
              <Checkbox
                onChange={e => {
                  setSplitByProduct(e.target.checked)
                  form.setFieldsValue({ split_product_by_sizewise: e.target.checked })
                }}
                checked={splitByProduct}
              >
                Split Product by sizewise
              </Checkbox>
            </Form.Item>
            <Form.Item label="" name="favorite" className="mt-4">
              <Checkbox
                onChange={e => {
                  form.setFieldsValue({ favorite: e.target.checked })
                }}
                name="favorite"
                checked={form.getFieldValue('favorite')}
              >
                Add to Favorite
              </Checkbox>
            </Form.Item>
          </Space>
          {!splitByProduct ? (
            <div className="p-6 bg-white rounded-2xl shadow-md">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1 border rounded-xl p-4">
                  <h3 className="font-semibold mb-2">Opening Stock</h3>
                  <Form.Item label="Qty" name="opening_stock_qty">
                    <InputNumber
                      onChange={val => handleSingleProductChange('opening_stock_qty', val)}
                      value={splitByProductValue?.opening_stock_qty}
                      className="bg-yellow-100"
                    />
                  </Form.Item>
                  <Form.Item label="Rate" name="opening_stock_rate">
                    <InputNumber
                      onChange={val => handleSingleProductChange('opening_stock_rate', val)}
                      value={splitByProductValue?.opening_stock_rate}
                      className="bg-yellow-100"
                    />
                  </Form.Item>
                </div>

                {/* Prices & Rates */}
                <div className="col-span-2 border rounded-xl p-4">
                  <h3 className="font-semibold mb-2">Prices & Rates</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <Form.Item label="MRP" name="mrp">
                      <InputNumber
                        onChange={val => handleSingleProductChange('mrp', val)}
                        value={splitByProductValue?.mrp}
                        className="bg-yellow-100"
                      />
                    </Form.Item>
                    <Form.Item label="Sales Price" name="wholesale_price">
                      <InputNumber
                        onChange={val => handleSingleProductChange('wholesale_price', val)}
                        value={splitByProductValue?.wholesale_price}
                        className="bg-yellow-100"
                      />
                    </Form.Item>
                    <Form.Item label="2nd Rate" name="secondRate">
                      <InputNumber
                        onChange={val => handleSingleProductChange('opening_stock_rate', val)}
                        value={splitByProductValue?.opening_stock_rate}
                        disabled={true}
                        className="bg-yellow-100"
                      />
                    </Form.Item>
                    <Form.Item label="Labour" name="labor_rate">
                      <InputNumber
                        onChange={val => handleSingleProductChange('labor_rate', val)}
                        value={splitByProductValue?.labor_rate}
                        className="bg-yellow-100"
                      />
                    </Form.Item>
                    <Form.Item label="Cost Price" name="cost_price">
                      <InputNumber
                        onChange={val => handleSingleProductChange('cost_price', val)}
                        value={splitByProductValue?.cost_price}
                        className="bg-yellow-100"
                      />
                    </Form.Item>
                    <Form.Item label="Purch. Rate" name="purchaseRate">
                      <InputNumber
                        onChange={val => handleSingleProductChange('opening_stock_rate', val)}
                        value={splitByProductValue?.opening_stock_rate}
                        className="bg-yellow-100"
                      />
                    </Form.Item>
                  </div>
                </div>

                {/* Master Packaging */}
                <div className="col-span-1 border rounded-xl p-4">
                  <h3 className="font-semibold mb-2">Master Packaging</h3>
                  <Form.Item label="Crtn." name="master_pkg_carton">
                    <InputNumber
                      onChange={val => handleSingleProductChange('master_pkg_carton', val)}
                      value={splitByProductValue?.master_pkg_carton}
                      className="bg-yellow-100"
                    />
                  </Form.Item>
                  <Form.Item label="Qty" name="master_pkg_qty">
                    <InputNumber
                      onChange={val => handleSingleProductChange('master_pkg_qty', val)}
                      value={splitByProductValue?.master_pkg_qty}
                      className="bg-yellow-100"
                    />
                  </Form.Item>
                  <Form.Item label="MRP" name="master_pkg_mrp">
                    <InputNumber
                      onChange={val => handleSingleProductChange('master_pkg_mrp', val)}
                      value={splitByProductValue?.master_pkg_mrp}
                      className="bg-yellow-100"
                    />
                  </Form.Item>
                  <Form.Item label="Wight" name="master_pkg_weight">
                    <InputNumber
                      onChange={val => handleSingleProductChange('master_pkg_weight', val)}
                      value={splitByProductValue?.master_pkg_weight}
                      className="bg-yellow-100"
                    />
                  </Form.Item>
                </div>

                <div className="col-span-1 border rounded-xl p-4">
                  <h3 className="font-semibold mb-2">Inner Packaging</h3>
                  <Form.Item label="Crtn." name="master_inr_carton">
                    <InputNumber
                      onChange={val => handleSingleProductChange('master_inr_carton', val)}
                      value={splitByProductValue?.master_inr_carton}
                      className="bg-yellow-100"
                    />
                  </Form.Item>
                  <Form.Item label="Qty" name="master_inr_qty">
                    <InputNumber
                      onChange={val => handleSingleProductChange('master_inr_qty', val)}
                      value={splitByProductValue?.master_inr_qty}
                      className="bg-yellow-100"
                    />
                  </Form.Item>
                  <Form.Item label="MRP" name="master_inr_mrp">
                    <InputNumber
                      onChange={val => handleSingleProductChange('master_inr_mrp', val)}
                      value={splitByProductValue?.master_inr_mrp}
                      className="bg-yellow-100"
                    />
                  </Form.Item>
                  <Form.Item label="Wight." name="master_inr_weight">
                    <InputNumber
                      onChange={val => handleSingleProductChange('master_inr_weight', val)}
                      value={splitByProductValue?.master_inr_weight}
                      className="bg-yellow-100"
                    />
                  </Form.Item>
                </div>

                <div className="col-span-1 border rounded-xl p-4">
                  <h3 className="font-semibold mb-2">Retail Packaging</h3>
                  <Form.Item label="Qty" name="retail_pkg_qty">
                    <InputNumber
                      onChange={val => handleSingleProductChange('retail_pkg_qty', val)}
                      value={splitByProductValue?.retail_pkg_qty}
                      className="bg-yellow-100"
                    />
                  </Form.Item>
                  <Form.Item label="Wight." name="retail_pkg_weight">
                    <InputNumber
                      onChange={val => handleSingleProductChange('retail_pkg_weight', val)}
                      value={splitByProductValue?.retail_pkg_weight}
                      className="bg-yellow-100"
                    />
                  </Form.Item>
                </div>

                {/* Discount Section */}
                <div className="col-span-2 border rounded-xl p-4">
                  <h3 className="font-semibold mb-2">Discounts</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <Form.Item label="Scm." name="scheme">
                      <InputNumber
                        value={splitByProductValue?.scheme}
                        className="bg-yellow-100"
                        onChange={val => handleSingleProductChange('scheme', val)}
                      />
                    </Form.Item>
                    <Form.Item label="" name="scheme_as_amount">
                      <Checkbox
                        onChange={e =>
                          handleSingleProductChange('scheme_as_amount', e?.target?.checked)
                        }
                        checked={splitByProductValue?.scheme_as_amount}
                        name="scheme_as_amount"
                      >
                        As Amt.
                      </Checkbox>
                    </Form.Item>
                    <Form.Item label="Disc1" name="discount_one_percent">
                      <InputNumber
                        value={splitByProductValue?.discount_one_percent}
                        className="bg-yellow-100"
                        onChange={val => handleSingleProductChange('discount_one_percent', val)}
                      />
                    </Form.Item>
                    <Form.Item label="" name="discount_one_as_amount">
                      <Checkbox
                        onChange={e =>
                          handleSingleProductChange('discount_one_as_amount', e?.target?.checked)
                        }
                        checked={splitByProductValue?.discount_one_as_amount}
                        name="discount_one_as_amount"
                      >
                        As Amt.
                      </Checkbox>
                    </Form.Item>
                    <Form.Item label="Disc2" name="discount_two_percent">
                      <InputNumber
                        className="bg-yellow-100"
                        value={splitByProductValue?.discount_two_percent}
                        onChange={val => handleSingleProductChange('discount_two_percent', val)}
                      />
                    </Form.Item>
                    <Form.Item label="" name="discount_two_as_amount">
                      <Checkbox
                        onChange={e =>
                          handleSingleProductChange('discount_two_as_amount', e?.target?.checked)
                        }
                        checked={splitByProductValue?.discount_two_as_amount}
                        name="discount_two_as_amount"
                      >
                        As Amt.
                      </Checkbox>
                    </Form.Item>
                  </div>
                </div>

                {/* Free Scheme */}
                <div className="col-span-1 border rounded-xl p-4">
                  <h3 className="font-semibold mb-2">Free Scheme</h3>
                  <Form.Item label="Qty" name="scheme_qty">
                    <InputNumber
                      className="bg-yellow-100"
                      value={splitByProductValue?.scheme_qty}
                      onChange={val => handleSingleProductChange('scheme_qty', val)}
                    />
                  </Form.Item>
                  <Form.Item label="Free" name="scheme_free_qty">
                    <InputNumber
                      className="bg-yellow-100"
                      value={splitByProductValue?.scheme_free_qty}
                      onChange={val => handleSingleProductChange('scheme_free_qty', val)}
                    />
                  </Form.Item>
                  <Form.Item label="%" name="scheme_free_percent">
                    <InputNumber
                      max={100}
                      className="bg-yellow-100"
                      value={splitByProductValue?.scheme_free_percent}
                      onChange={val => handleSingleProductChange('scheme_free_percent', val)}
                    />
                  </Form.Item>
                </div>

                {/* Reorder Section */}
                <div className="col-span-3 border rounded-xl p-4">
                  <h3 className="font-semibold mb-2">Reorder Settings</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <Form.Item label="ReOrder Level" name="rol">
                      <InputNumber
                        className="bg-yellow-100"
                        value={splitByProductValue?.rol}
                        onChange={val => handleSingleProductChange('rol', val)}
                      />
                    </Form.Item>
                    <Form.Item label="Minimum Qty" name="minimum_qty">
                      <InputNumber
                        className="bg-yellow-100"
                        value={splitByProductValue?.minimum_qty}
                        onChange={val => handleSingleProductChange('minimum_qty', val)}
                      />
                    </Form.Item>
                  </div>
                  <Form.Item label="Note1" name="note_one">
                    <Select
                      value={splitByProductValue?.note_one}
                      onChange={value => handleSingleProductChange('note_one', value)}
                    >
                      <Option value="note1">Note 1</Option>
                    </Select>
                  </Form.Item>
                  <Form.Item label="Note2" name="note_second">
                    <Select
                      value={splitByProductValue?.note_one}
                      onChange={value => handleSingleProductChange('note_one', value)}
                    >
                      <Option value="note2">Note 2</Option>
                    </Select>
                  </Form.Item>
                </div>
              </div>
            </div>
          ) : (
            <>
              <Button type="primary" onClick={handleAddRow}>
                Add More
              </Button>
              <Table
                columns={columns}
                dataSource={dataSource}
                pagination={false}
                bordered
                size="small"
              />
            </>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end gap-4 mt-6">
          {/* <Button type="default">View</Button> */}
          <Button type="dashed" onClick={() => handleClear()}>
            Cancel
          </Button>
          <Button type="primary" loading={isLoading} htmlType="submit">
            Save
          </Button>
          {/* <Button danger>Exit</Button> */}
        </div>

        <Modal
          title="Product size"
          closable={{ 'aria-label': 'Custom Close Button' }}
          open={isModalOpen}
          onOk={handleOk}
          okButtonProps={{ disabled: !selectSize?.newId }}
          onCancel={toggleSizeModal}
        >
          {productSize?.length > 0 ? (
            <ul>
              {productSize?.map(d => {
                return (
                  <li
                    style={{
                      background: d?.id === selectSize?.newId ? '#4096ff' : '#f0f0f0',
                      margin: '4px',
                      padding: '4px',
                      cursor: 'pointer'
                    }}
                    onClick={() =>
                      setSelectSize({
                        ...selectSize,
                        newId: d?.id,
                        size: d?.description
                      })
                    }
                  >
                    {d?.description}
                  </li>
                )
              })}
            </ul>
          ) : (
            'No Data Found'
          )}
        </Modal>
      </Form>
    </div>
  )
}
