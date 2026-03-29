import dayjs from 'dayjs'
export interface SalesItem {
  id: string | number
  product_size_id: string
  description: string
  size: string
  box: number
  pcs: number
  qty: number
  uom: string
  gross_rate: number
  scm_percent: number
  disc1_percent: number
  disc2_percent: number
  basic_rate: number
  cgst_percent: number
  cgst_amount: number
  sgst_percent: number
  sgst_amount: number
  igst_percent: number
  igst_amount: number
  amount: number
  remark: string
  sizeList: any
}

export interface AddLessDetail {
  description: string
  percent: number
  amount: number
}

export interface SaleRegisterData {
  register_type: string
  nature: string
  invoice_type: string
  tax_type: string
  account_id: string
  tax_method: string
  branch_name: string
  book: string
  reg_no: string
  address: string
  mobile: string
  reg_type: string
  pos: string
  account_balance: string
  bill_no: string
  bill_date: dayjs.Dayjs | Date | string | null
  gstr_3b_date: dayjs.Dayjs | Date | string | null
  challan_no: string
  challan_date: dayjs.Dayjs | Date | string | null
  order_ref_no: string
  order_ref_date: dayjs.Dayjs | Date | string | null
  terms: number
  terms_date: dayjs.Dayjs | Date | string | null
  eway_bill_no: string
  //   sales_items: SalesItem[]
  memo: string
  other_exp: number
  cd: number
  rcm: string
  add_less_details: AddLessDetail[]
  cash_received: number
  total_weight: number
  net_balance: number
  sub_total_amount: number
  add_less_amount: number
  round_off: number
  net_amount: number
  tcs_tds: string
  tcs_tds_percentage: number
  tcs_tds_amount: number
  tcs_tds_total_amount: number
  net_payable: number
  print_bill: boolean
  original_bill: boolean
  duplicate_bill: boolean
  triplicate_bill: boolean
  fourth_copy_bill: boolean
  print_ac_balance: boolean
  to_excel_file: boolean
  sales_expenses: {
    description: string
    amount: number
  }
  sales_vat_tax: {
    description: string
    percent: number
    amount: number
  }
}
