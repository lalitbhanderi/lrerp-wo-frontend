export interface ProductGroup {
  company_id?: string
  id?: string
  description: string
}


export interface IProductStock {
  size_id: string;
  opening_stock_qty: number;
  opening_stock_rate: number;
  mrp: number;
  retail_price: number;
  wholesale_price: number;
  labor_rate: number;
  cost_price: number;
  purchase_rate: number;
  master_pkg_carton: number;
  master_pkg_qty: number;
  master_pkg_mrp: number;
  master_pkg_weight: number;
  master_inr_carton: number;
  master_inr_qty: number;
  master_inr_mrp: number;
  master_inr_weight: number;
  scheme: number;
  scheme_as_amount: boolean;
  discount_one_percent: number;
  discount_one_as_amount: boolean;
  discount_two_percent: number;
  discount_two_as_amount: boolean;
  scheme_qty: number;
  scheme_free_qty: number;
  scheme_free_percent: number;
  retail_pkg_qty: number;
  retail_pkg_weight: number;
  rol: number;
  minimum_qty: number;
  note_one: string;
  note_second: string;
  remark: string;
}

