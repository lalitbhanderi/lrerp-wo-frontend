export interface GstRow {
  id: string | number
  transaction_type: 'Normal' | 'Jobwork' | 'Export' | 'GarmentsFootwear'
  gst_percent: string | number
  cgst_percent: number
  sgst_percent: number
  igst_percent: number
  hsn_sac?: string
  gst_inclusive?: boolean
  sale_value?: number
  cess_percent?: number
}

export interface ProductRow {
  id: string | number
  size_id: string
  barcode: string
  size: string
  mrp: number
  cost_price: number
  purchase_rate: number
  retail_price: number
  wholesale_price: number
  note_one: string
  note_second: string
  rol: number
  minimum_qty: number
  opening_stock_qty: number
  opening_stock_rate: number
  sd_percent: number
  cd_percent: number
  td_percent: number
  sch_qty: number
  free_qty: number
  s_percent: number
  pack_dr: number
  remark: string
  master_pkg_qty: number
  content_qty: number
  discount_one_percent: number
  discount_two_percent: number
  retail_pkg_weight: number
  labor_rate: number
  scheme_qty: number
  scheme_free_qty: number
  scheme_free_percent: number
  is_active: boolean
}

export interface Product {
  register_type: string
  product_type: string
  nature: string
  group_name: string
  sub_group_name: string
  product_name: string
  bill_name: string
  unit: string
  rate_per_qty: number
  measure_unit: string
  content_unit: string
  reorder_level: number
  gst_slab_percent: number
  cgst_percent: number
  sgst_percent: number
  igst_percent: number
  hsn_code: number
  gst_rate_on_job: number
  vat_free: boolean
  vat_percent: number
  add_tax_percent: number
  cst_percent: number
  form_no: string
  service_tax_percent: number
  commission_on: string
  commission_rate: number
  currency: string
  octroi_rate: number
  op_stock: number
  mrp_per_kg: number
  general_remark: string
  favorite: boolean
}

export interface ProductGST {
  id: string
  transaction_type: 'Normal' | 'Jobwork' | 'Export' | 'GarmentsFootwear'
  gst_percent: number
  cgst_percent: number
  sgst_percent: number
  igst_percent: number
  hsn_sac?: string
  gst_inclusive?: boolean
  sale_value?: number
  cess_percent?: number
}
export interface ProductUnit {
  is_active: boolean
  id: string
  user_id: string | null
  company_id: string | null
  description: string
  decimal: number
  divisible: number
  show_HxWxL_frame: boolean
  createdAt: string
  updatedAt: string
}
