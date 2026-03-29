export interface Account {
  company_id?: string
  id?: string
  name: string
  email: string
  mobile: string
  area: string
  address: string
  opening_balance: number
  balance_type: string,
  state_id: string
  city_id: string
}

export interface IAccountPage {
  toggleModel?: () => void
  initialValues: Partial<Account>
  setInitialValues: (values: Partial<Account>) => void
}
