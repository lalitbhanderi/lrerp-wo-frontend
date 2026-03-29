"use client";
import {
  Button,
  Checkbox,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Modal,
  Select,
  Table,
  Tabs,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { useEffect, useState } from "react";
import AccountPage from "../../account/page";
import axiosInstance from "../../service/axios";
import { getGST } from "../../service/utils";
import { Account } from "../../types/account";
import { SaleRegisterData, SalesItem } from "../../types/sale-register";
import CommonSearch from "../../components/common/CommonSearch";
import dayjs from "dayjs";
import CreateProductForm from "../../page";
import {
  invoiceTypeOptions,
  natureSaleOptions,
  rcmOptions,
  registerTypeOption,
  regTypeOptions,
  taxMethodOptions,
  taxTypeOptions,
  tcsTdsOptions,
} from "@/app/service/string";
import TabPane from "antd/es/tabs/TabPane";

const { Option } = Select;

interface VatTaxRow {
  key: string;
  description: string;
  percent: number;
  amount: number;
}

const salesData: SalesItem[] = [
  {
    id: new Date().getTime(),
    product_size_id: "",
    description: "",
    size: "",
    box: 0,
    pcs: 0,
    qty: 0,
    uom: "",
    gross_rate: 0,
    scm_percent: 0,
    disc1_percent: 0,
    disc2_percent: 0,
    basic_rate: 0,
    cgst_percent: 0,
    cgst_amount: 0,
    sgst_percent: 0,
    sgst_amount: 0,
    igst_percent: 0,
    igst_amount: 0,
    amount: 0,
    remark: "",
    sizeList: [],
  },
];

// Demo table columns and data
const columns: ColumnsType<VatTaxRow> = [
  {
    title: <></>,
    dataIndex: "description",
    width: 22,
    onHeaderCell: () => ({ className: "!bg-gray-300 !rounded-0" }),
  },
  {
    title: "Description",
    dataIndex: "description",
    align: "center",
    onHeaderCell: () => ({ className: "!bg-gray-300 !rounded-0" }),
  },
  {
    title: "%",
    dataIndex: "percent",
    width: 40,
    align: "center",
    onHeaderCell: () => ({ className: "!bg-gray-300 !rounded-0" }),
  },
  {
    title: "Amount",
    dataIndex: "amount",
    width: 70,
    align: "center",
    onHeaderCell: () => ({ className: "!bg-gray-300 !rounded-0" }),
  },
];

const data: any[] = [];

const initialData: SaleRegisterData = {
  register_type: "General Trading",
  nature: "Credit",
  invoice_type: "GST-Tax Invoice",
  tax_type: "Local",
  account_id: "",
  tax_method: "Exclusive",
  branch_name: "",
  book: "",
  reg_no: "",
  address: "",
  mobile: "",
  pos: "",
  reg_type: "Not Applicable",
  account_balance: "0",
  bill_no: "",
  bill_date: dayjs(),
  gstr_3b_date: dayjs(),
  challan_no: "",
  challan_date: dayjs(),
  order_ref_no: "",
  order_ref_date: dayjs(),
  terms: 0,
  terms_date: dayjs(),
  eway_bill_no: "",
  memo: "",
  other_exp: 0,
  cd: 0,
  rcm: "No",
  add_less_details: [],
  cash_received: 0,
  total_weight: 0,
  net_balance: 0,
  sub_total_amount: 0,
  add_less_amount: 0,
  round_off: 0,
  net_amount: 0,
  tcs_tds: "TCS",
  tcs_tds_percentage: 0,
  tcs_tds_amount: 0,
  tcs_tds_total_amount: 0,
  net_payable: 0,
  print_bill: false,
  original_bill: false,
  duplicate_bill: false,
  triplicate_bill: false,
  fourth_copy_bill: false,
  print_ac_balance: false,
  to_excel_file: false,
  sales_expenses: {
    description: "",
    amount: 0,
  },
  sales_vat_tax: {
    description: "",
    percent: 0,
    amount: 0,
  },
};

const SaleRegisterForm = () => {
  const [form] = Form.useForm();
  const [salesItem, setSalesItem] = useState<SalesItem[]>(salesData);

  const [selectAccountData, setSelectAccountData] = useState<any>({});
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState<boolean>(false);
  const [selectSize, setSelectSize] = useState<{
    id: string | number;
    size: string;
    newId?: string;
  }>({
    id: "",
    size: "",
    newId: "",
  });
  const [productList, setProductList] = useState([]);
  const [selectProduct, setSelectProduct] = useState<any>({});
  console.log("selectProduct", selectProduct);

  const [accountList, setAccountList] = useState<Account[]>([]);
  const [type, setType] = useState<string>("list");
  const [typeProduct, setTypeProduct] = useState<string>("list");
  const [initialValues, setInitialValues] = useState<Partial<Account>>({
    name: "",
    email: "",
    mobile: "",
    area: "",
    address: "",
    opening_balance: 0,
    balance_type: "Dr",
  });
  const [selectProductData, setSelectProductData] = useState<any>({});

  const toggleSizeModal = () => setIsModalOpen(!isModalOpen);

  const toggleAccountSizeModal = () => {
    setType("list");
    setIsAccountModalOpen(!isAccountModalOpen);
  };

  const handleEdit = async (id: string) => {
    try {
      await axiosInstance.get(`/account/${id}`).then((res) => {
        setType("edit");
        setInitialValues(res?.data?.data || {});
      });
    } catch (error) {
      console.log("error", error);
    }
  };

  const handleOk = () => {
    const newData = salesItem?.map((row) =>
      row.id === selectSize?.id
        ? {
            ...row,
            size: selectSize?.size,
            product_size_id: selectSize?.newId + "",
          }
        : row
    );
    setSalesItem(newData);
    setIsModalOpen(false);
  };

  const handleAccountOk = () => {
    form.setFieldsValue({
      ...selectAccountData,
    });
    toggleAccountSizeModal();
  };

  const handleProductOk = () => {
    if (!!selectProductData?.id) {
      const gst = getGST(selectProduct?.product_gst, "Jobwork");
      const updateData = salesItem?.map((row) => {
        if (row?.id === selectProduct?.pid) {
          return {
            ...row,
            id: selectProduct?.id,
            description: selectProduct?.product_name,
            product_size_id: selectProduct?.product_sizes?.at(0)?.id + "",
            size: selectProduct?.sizes?.at(0)?.product_sizes?.description || "",
            sizeList: selectProduct?.product_sizes || [],
            box: 0,
            pcs: 0,
            qty: 0,
            uom: "",
            gross_rate: 0,
            scm_percent: 0,
            disc1_percent: 0,
            disc2_percent: 0,
            basic_rate: 0,
            cgst_percent:
              form.getFieldValue("tax_type") === "Local" && gst?.cgst_percent
                ? +gst?.cgst_percent
                : 0,
            cgst_amount: 0,
            sgst_percent:
              form.getFieldValue("tax_type") === "Local" && !!gst?.sgst_percent
                ? +gst?.sgst_percent
                : 0,
            sgst_amount: 0,
            igst_percent:
              form.getFieldValue("tax_type") !== "Local" && !!gst?.igst_percent
                ? +gst?.igst_percent
                : 0,
            igst_amount: 0,
            amount: 0,
            remark: "",
          };
        }
        return row;
      });
      setSalesItem(updateData as SalesItem[]);
    }
    toggleSizeModal();
  };

  useEffect(() => {
    if (initialData) {
      form.setFieldsValue({
        ...initialData,
        tax_type: "Local",
      });
    }
  }, [initialData]);

  const getTotalAmt = (data: any) => {
    let amt = 0;
    let cgstAmt = 0;
    let sgstAmt = 0;
    let igstAmt = 0;
    amt = data?.gross_rate * data?.qty;

    if (data?.disc1_percent) {
      amt = data?.disc1_percent
        ? data?.gross_rate * data?.qty -
          (data?.qty * data?.gross_rate * data?.disc1_percent) / 100
        : data?.gross_rate * data?.qty;
    }

    if (data?.sgst_percent) {
      sgstAmt = data?.sgst_percent
        ? (data?.qty * data?.gross_rate * data?.sgst_percent) / 100
        : data?.sgst_percent;
    }

    if (data?.cgst_percent) {
      cgstAmt = data?.cgst_percent
        ? (data?.qty * data?.gross_rate * data?.cgst_percent) / 100
        : data?.cgst_percent;
    }

    if (data?.igst_percent) {
      igstAmt = data?.igst_percent
        ? (data?.qty * data?.gross_rate * data?.igst_percent) / 100
        : data?.igst_percent;
    }
    return amt - igstAmt - sgstAmt - cgstAmt;
  };

  const getGstAmt = (data: any, field: string) => {
    return data?.[field]
      ? (data?.qty * data?.gross_rate * data?.[field]) / 100
      : data?.[field];
  };

  const onFinish = async (values: SaleRegisterData) => {
    await axiosInstance
      .post("/sales-register", {
        ...values,
        bill_date: (values?.bill_date as dayjs.Dayjs)?.format("YYYY-MM-DD"),
        gstr_3b_date: (values?.gstr_3b_date as dayjs.Dayjs)?.format(
          "YYYY-MM-DD"
        ),
        challan_date: (values?.challan_date as dayjs.Dayjs)?.format(
          "YYYY-MM-DD"
        ),
        order_ref_date: (values?.order_ref_date as dayjs.Dayjs)?.format(
          "YYYY-MM-DD"
        ),
        terms_date: (values?.terms_date as dayjs.Dayjs)?.format("YYYY-MM-DD"),
        terms: values?.terms || 0,
        sales_items: salesItem
          ?.filter((d) => !!d?.product_size_id)
          ?.map((d) => {
            const copy = { ...d } as any;
            if (typeof copy?.id === "number" || typeof copy?.id === "string") {
              delete copy.id;
            }
            return copy;
          }),
        company_id: localStorage.getItem("company_data")
          ? JSON.parse(localStorage.getItem("company_data") || "{}")?.id
          : "",
        multi_journal_posting: [],
        add_less_details: [],
      })
      .then((response) => {});
  };

  const handleInputChange = (
    key: string | number,
    field: keyof SalesItem,
    value: any
  ) => {
    const newData = salesItem?.map((row) =>
      row.id === key ? { ...row, [field]: value } : row
    );
    setSalesItem(newData);
  };

  const getTotalGST = (data: any, field: string) => {
    return data?.reduce((acc: any, item: any) => {
      return (acc += getGstAmt(item, field));
    }, 0);
  };

  const salesColumns: ColumnsType<SalesItem> = [
    {
      title: "Description",
      dataIndex: "description",
      className: "!bg-[#e6e6d8] border-0",
      // width: 500,
      render: (_, record) => (
        <Input
          size="small"
          classNames={{ input: "!h-[22px] !bg-[#e6e6d8] border-grey" }}
          tabIndex={13}
          value={record?.description}
          onClick={() => {
            toggleSizeModal();
            setSelectProduct({ ...record, pid: record?.id });
          }}

          // onChange={e => handleInputChange(record?.id, 'description', e.target.value)}
        />
      ),
    },
    {
      title: "Size",
      dataIndex: "size",
      width: 130,
      className: "!bg-[#e6e6d8] border-0",
      render: (_, record) => (
        <Select
          size="small"
          onChange={(value) => {
            handleInputChange(record?.id, "size", value);
          }}
          value={record?.size}
          className="!h-[22px] w-full [&_.ant-select-selector]:!bg-[#e6e6d8] [&_.ant-select-selector]:!border-[#9ca3af]  "
        >
          {record?.sizeList?.map((d: any) => {
            return (
              <Select.Option size="small" value={d?.id}>
                {d?.size?.description}
              </Select.Option>
            );
          })}
        </Select>
      ),
    },
    {
      title: "Qty",
      dataIndex: "qty",
      width: 60,
      className: "!bg-[#e6e6d8] border-0",
      render: (_, record) => (
        <InputNumber
          size="small"
          className="max-w-[60px] !bg-[#e6e6d8] border-grey"
          onChange={(value) => {
            handleInputChange(record?.id, "qty", value);
          }}
          min={0}
          value={record?.qty}
          controls={false}
        />
      ),
    },
    {
      title: "UOM",
      dataIndex: "uom",
      width: 60,
      className: "!bg-[#e6e6d8] border-0",
      render: (_, record) => (
        <Input
          size="small"
          className="max-w-[60px] !bg-[#e6e6d8] border-grey"
          disabled={true}
          value={record?.uom}
          onChange={(e) => handleInputChange(record?.id, "uom", e.target.value)}
        />
      ),
    },
    {
      title: "Gross Rate",
      dataIndex: "gross_rate",
      className: "!bg-[#e6e6d8] border-0",
      width: 60,
      render: (_, record) => (
        <InputNumber
          size="small"
          className="max-w-[60px] !bg-[#e6e6d8] border-grey"
          onChange={(value) => {
            handleInputChange(record?.id, "gross_rate", value);
          }}
          min={0}
          value={record?.gross_rate}
          controls={false}
        />
      ),
    },
    // {
    //   title: 'Per Unit',
    //   dataIndex: 'box',
    //   render: (_, record) => (
    //     <InputNumber
    //       onChange={value => {
    //         handleInputChange(record?.id, 'box', value)
    //       }}
    //       value={record?.box}
    //     />
    //   )
    // },
    // {
    //   title: 'PCS',
    //   dataIndex: 'pcs',
    //   render: (_, record) => (
    //     <InputNumber
    //       onChange={value => {
    //         handleInputChange(record?.id, 'pcs', value)
    //       }}
    //       value={record?.pcs}
    //     />
    //   )
    // },
    {
      title: "DSC1 %",
      dataIndex: "disc1_percent",
      className: "!bg-[#e6e6d8] border-0",
      width: 60,
      render: (_, record) => (
        <InputNumber
          size="small"
          className="max-w-[60px] !bg-[#e6e6d8] border-grey"
          onChange={(value) => {
            handleInputChange(record?.id, "disc1_percent", value);
          }}
          min={0}
          value={record?.disc1_percent}
          controls={false}
        />
      ),
    },
    // {
    //   title: 'DSC2 %',
    //   dataIndex: 'disc1_percent',
    //   render: (_, record) => (
    //     <InputNumber
    //       onChange={value => {
    //         handleInputChange(record?.id, 'disc2_percent', value)
    //       }}
    //       value={record?.disc2_percent}
    //     />
    //   )
    // },
    {
      title: "Basic Rate",
      dataIndex: "basic_rate",
      width: 60,
      className: "!bg-[#e6e6d8] border-0 ",
      render: (_, record) => (
        <InputNumber
          size="small"
          className="max-w-[60px] !bg-[#e6e6d8] border-grey"
          disabled={true}
          min={0}
          value={
            record?.disc1_percent
              ? record?.gross_rate * record?.qty -
                (record?.qty * record?.gross_rate * record?.disc1_percent) / 100
              : record?.gross_rate * record?.qty
          }
          controls={false}
        />
      ),
    },
    {
      title: "CGST %",
      dataIndex: "cgst_percent",
      width: 60,
      className: "!bg-[#e6e6d8] border-0 ",
      render: (_, record) => (
        <InputNumber
          size="small"
          className="max-w-[60px] !bg-[#e6e6d8] border-grey"
          onChange={(value) => {
            handleInputChange(record?.id, "cgst_percent", value);
          }}
          min={0}
          value={record?.cgst_percent}
          controls={false}
        />
      ),
    },
    {
      title: "CGST Amt.",
      dataIndex: "cgst_amount",
      width: 60,
      className: "!bg-[#e6e6d8] border-0 ",
      render: (_, record) => (
        <InputNumber
          size="small"
          className="max-w-[60px] !bg-[#e6e6d8] border-grey"
          disabled={true}
          min={0}
          value={getGstAmt(record, "cgst_percent")}
          controls={false}
        />
      ),
    },
    {
      title: "SGST %",
      dataIndex: "sgst_percent",
      width: 60,
      className: "!bg-[#e6e6d8] border-0 ",
      render: (_, record) => (
        <InputNumber
          size="small"
          className="max-w-[60px] !bg-[#e6e6d8] border-grey"
          onChange={(value) => {
            handleInputChange(record?.id, "sgst_percent", value);
          }}
          min={0}
          value={record?.sgst_percent}
          controls={false}
        />
      ),
    },
    {
      title: "SGST Amt.",
      dataIndex: "sgst_amount",
      width: 60,
      className: "!bg-[#e6e6d8] border-0",
      render: (_, record) => (
        <InputNumber
          size="small"
          className="max-w-[60px] !bg-[#e6e6d8] border-grey"
          disabled={true}
          onChange={(value) => {
            handleInputChange(record?.id, "sgst_amount", value);
          }}
          min={0}
          value={getGstAmt(record, "sgst_percent")}
          controls={false}
        />
      ),
    },
    ...(form.getFieldValue("tax_type") !== "Local"
      ? [
          {
            title: "IGST %",
            dataIndex: "igst_percent",
            width: 60,
            className: "!bg-[#e6e6d8] border-0",
            render: (_: any, record: SalesItem) => (
              <InputNumber
                size="small"
                className="max-w-[60px] !bg-[#e6e6d8] border-grey"
                onChange={(value) => {
                  handleInputChange(record?.id, "igst_percent", value);
                }}
                min={0}
                value={record?.igst_percent}
                controls={false}
              />
            ),
          },
          {
            title: "IGST Amt.",
            dataIndex: "igst_amount",
            width: 60,
            className: "!bg-[#e6e6d8] border-0",
            render: (_: any, record: SalesItem) => (
              <InputNumber
                size="small"
                className="max-w-[60px] !bg-[#e6e6d8] border-grey"
                onChange={(value) => {
                  handleInputChange(record?.id, "igst_amount", value);
                }}
                min={0}
                value={getGstAmt(record, "igst_percent")}
                controls={false}
              />
            ),
          },
        ]
      : []),
    {
      title: "Amount",
      dataIndex: "amount",
      width: 60,
      className: "!bg-[#e6e6d8] border-0",
      render: (_, record) => (
        <InputNumber
          size="small"
          className="max-w-[60px] !bg-[#e6e6d8] border-grey"
          // disabled={true}
          onChange={(value) => {
            handleInputChange(record?.id, "amount", value);
          }}
          min={0}
          value={getTotalAmt(record)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              setSalesItem([
                ...salesItem,
                {
                  ...salesData?.[0],
                  id: new Date().getTime(),
                },
              ]);
            }
          }}
          controls={false}
        />
      ),
    },
  ];

  const getNetPayable = () => {
    return salesItem?.reduce((acc, item) => acc + getTotalAmt(item), 0);
  };

  const fetchProductList = async (
    page: number = 0,
    limit: number = 10,
    search: string = ""
  ) => {
    try {
      await axiosInstance
        .get(
          `/product?offset=${page}&limit=${limit}${
            !!search ? `&keyword=${search}` : ""
          }`
        )
        .then((res) => {
          setProductList(res?.data?.data?.products || []);
        });
    } catch (error) {}
  };

  const fetchAccount = async (
    page: number,
    limit: number,
    search: string = ""
  ) => {
    await axiosInstance
      .get(
        `/account?offset=${page}&limit=${limit}${
          !!search ? `&keyword=${search}` : ""
        }`
      )
      .then((res) => {
        setAccountList(res?.data?.data?.accounts || []);
      });
  };

  useEffect(() => {
    fetchAccount(0, 100);
  }, []);

  useEffect(() => {
    fetchProductList(0, 100);
  }, []);

  return (
    <div className="flex flex-col gap-1 bg-white rounded-2xl shadow-md p-3">
      <h2 className="text-md leading-normal font-semibold">
        Create Sale Registration
      </h2>
      <Form
        form={form}
        onFinish={onFinish}
        className=" bg-white rounded-lg flex flex-col gap-2 "
      >
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-1">
            <div className="grid grid-cols-[460px_1fr] gap-9 !h-[22px] !items-center">
              <Form.Item
                className="!mb-0 custom-form-label h-[24px] "
                label={
                  <label className="!min-w-[59px] text-[12px]">Register</label>
                }
                name="register_type"
              >
                <Select
                  size="small"
                  tabIndex={1}
                  placeholder="Select Register Type"
                  onChange={(value) => {
                    form.setFieldsValue({
                      register_type: !!value ? value : "",
                    });
                  }}
                  value={form.getFieldValue("register_type")}
                  className="custom-form-input !text-[12px] "
                >
                  {registerTypeOption?.map((d: string) => {
                    return <Select.Option value={d}>{d}</Select.Option>;
                  })}
                </Select>
              </Form.Item>
              <Form.Item
                className="h-fit !mb-0 "
                label={<label>Nature</label>}
                name="nature"
              >
                <Select
                  size="small"
                  tabIndex={2}
                  onChange={(value) => {
                    form.setFieldsValue({
                      nature: !!value ? value : "",
                    });
                  }}
                  value={form.getFieldValue("nature")}
                >
                  {natureSaleOptions?.map((d: string) => {
                    return <Select.Option value={d}>{d}</Select.Option>;
                  })}
                </Select>
              </Form.Item>
            </div>
            <div className="flex  gap-1  !h-[22px] !items-center">
              <Form.Item
                className="h-fit !mb-0 w-full "
                label={<label className="!min-w-[59px]">M/s</label>}
                name="account_name"
              >
                <Input
                  size="small"
                  onChange={(e) => {
                    form.setFieldsValue({
                      account_name: e?.target?.value,
                    });
                  }}
                  disabled={true}
                  value={form.getFieldValue("account_name")}
                  className="ant-input-custom "
                />
              </Form.Item>
              <Button
                size="small"
                tabIndex={3}
                key="add_account"
                className=" max-h-[26px]"
                onClick={() => {
                  setSelectAccountData({
                    account_id: form.getFieldValue("account_id"),
                    account_name: form.getFieldValue("account_name"),
                    address: form.getFieldValue("address"),
                    account_balance: form.getFieldValue("account_balance"),
                    mobile: form.getFieldValue("mobile"),
                    state: form.getFieldValue("state"),
                    reg_type: "Regular",
                  });
                  toggleAccountSizeModal();
                }}
              >
                Add
              </Button>
            </div>
            <div className="grid grid-cols-[450px_1fr] gap-1 !h-[22px] !items-center">
              <Form.Item
                className="h-fit !mb-0"
                label={<label className="!min-w-[59px]">Books</label>}
                name="book"
              >
                <Select
                  size="small"
                  onChange={(value) => {
                    form.setFieldsValue({
                      book: !!value ? value : "",
                    });
                  }}
                  value={form.getFieldValue("book")}
                >
                  <Select.Option value="Local">Local</Select.Option>
                  <Select.Option value="Inclusive2">Inclusive2</Select.Option>
                </Select>
              </Form.Item>

              <Form.Item className="h-fit !mb-0" label="Reg No" name="reg_no">
                <Input
                  size="small"
                  onChange={(e) => {
                    form.setFieldsValue({
                      reg_no: e?.target?.value,
                    });
                  }}
                  value={form.getFieldValue("reg_no")}
                />
              </Form.Item>
            </div>
            <div className="grid grid-cols-1 gap-4  ">
              <Form.Item
                className="!mb-0 !h-auto custom-form-text-area-wrapper"
                label={<label className="!min-w-[59px]">Address</label>}
                name="address"
              >
                <Input.TextArea
                  style={{ resize: "none" }}
                  size="small"
                  rows={2}
                  onChange={(e) => {
                    form.setFieldsValue({
                      address: e?.target?.value,
                    });
                  }}
                  value={form.getFieldValue("address")}
                  className="custom-form-textarea"
                />
              </Form.Item>
            </div>
            <div className="grid grid-cols-[220px_1fr] gap-50 !h-[22px] !items-center">
              <Form.Item
                className="h-fit !mb-0"
                label={<label className="!min-w-[59px]">Mobile</label>}
                name="mobile"
                rules={[
                  {
                    pattern: /^[0-9]{10}$/,
                    message: "Enter a valid 10-digit mobile",
                  },
                ]}
              >
                <Input
                  size="small"
                  onChange={(e) => {
                    form.setFieldsValue({
                      mobile: e?.target?.value,
                    });
                  }}
                  maxLength={10}
                  value={form.getFieldValue("mobile")}
                />
              </Form.Item>

              <div className="grid grid-cols-[80px_1fr] gap-0">
                <Form.Item className="h-fit !mb-0" label="POS" name="pos">
                  <Input
                    size="small"
                    onChange={(e) => {
                      form.setFieldsValue({
                        pos: e?.target?.value,
                      });
                    }}
                    value={form.getFieldValue("pos")}
                  />
                </Form.Item>
                <Form.Item className="h-fit !mb-0" name="pos-2">
                  <Input
                    size="small"
                    onChange={(e) => {
                      form.setFieldsValue({
                        pos: e?.target?.value,
                      });
                    }}
                    value={form.getFieldValue("pos")}
                  />
                </Form.Item>
              </div>
            </div>
            <div className="grid grid-cols-[220px_1fr] gap-50 !h-[22px] !items-center">
              <Form.Item
                className="h-fit !mb-0"
                label={<label className="!min-w-[59px]">Reg. Type</label>}
                name="reg_type"
              >
                <Select
                  size="small"
                  onChange={(value) => {
                    form.setFieldsValue({
                      reg_type: !!value ? value : "",
                    });
                  }}
                  value={form.getFieldValue("reg_type")}
                >
                  {regTypeOptions?.map((d: string) => {
                    return <Select.Option value={d}>{d}</Select.Option>;
                  })}
                </Select>
              </Form.Item>
              <Form.Item
                className="h-fit !mb-0"
                label="Account Balance"
                name="account_balance"
              >
                <InputNumber
                  size="small"
                  className="!w-full"
                  onChange={(e) => {
                    form.setFieldsValue({
                      account_balance: e + "",
                    });
                  }}
                  value={form.getFieldValue("account_balance")}
                />
              </Form.Item>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="grid grid-cols-[200px_1fr] gap-2">
              <Form.Item
                className="h-fit !mb-0"
                label={<label className="min-w-[77px]">Invoice Type</label>}
                name="invoice_type"
              >
                <Select
                  size="small"
                  tabIndex={4}
                  onChange={(value) => {
                    form.setFieldsValue({
                      invoice_type: !!value ? value : "",
                    });
                  }}
                  value={form.getFieldValue("invoice_type")}
                >
                  {invoiceTypeOptions?.map((d: string) => {
                    return <Select.Option value={d}>{d}</Select.Option>;
                  })}
                </Select>
              </Form.Item>
              <div className="grid grid-cols-[1fr_100px] gap-0.5">
                <Form.Item
                  className="h-fit !mb-0"
                  label={<label className="w-[70px]">Tax Type</label>}
                  name="tax_type"
                >
                  <Select
                    size="small"
                    onChange={(value) => {
                      form.setFieldsValue({
                        tax_type: !!value ? value : "",
                      });
                    }}
                    value={form.getFieldValue("tax_type")}
                  >
                    {taxTypeOptions?.map((d: string) => {
                      return <Select.Option value={d}>{d}</Select.Option>;
                    })}
                  </Select>
                </Form.Item>
                <Form.Item className="h-fit !mb-0" name="tax_type">
                  <Select
                    size="small"
                    onChange={(value) => {
                      form.setFieldsValue({
                        tax_type: !!value ? value : "",
                      });
                    }}
                    value={form.getFieldValue("tax_type")}
                  >
                    {taxTypeOptions?.map((d: string) => {
                      return <Select.Option value={d}>{d}</Select.Option>;
                    })}
                  </Select>
                </Form.Item>
              </div>
            </div>
            <div className="grid grid-cols-[200px_1fr] gap-2">
              <Form.Item
                className="h-fit !mb-0"
                label={<label className="min-w-[77px]">Tax Method</label>}
                name="tax_method"
              >
                <Select
                  size="small"
                  onChange={(value) => {
                    form.setFieldsValue({
                      tax_method: !!value ? value : "",
                    });
                  }}
                  value={form.getFieldValue("tax_method")}
                >
                  {taxMethodOptions?.map((d: string) => {
                    return <Select.Option value={d}>{d}</Select.Option>;
                  })}
                </Select>
              </Form.Item>

              <Form.Item
                className="h-fit !mb-0"
                label="From Branch"
                name="from_branch"
              >
                <Select
                  size="small"
                  onChange={(value) => {
                    form.setFieldsValue({
                      from_branch: !!value ? value : "",
                    });
                  }}
                  value={form.getFieldValue("from_branch")}
                >
                  <Select.Option value="Gota, Ahmedabad">
                    Gota, Ahmedabad
                  </Select.Option>
                  <Select.Option value="Inclusive2">Inclusive2</Select.Option>
                </Select>
              </Form.Item>
            </div>
            <div className="grid grid-cols-[200px_1fr]  gap-[31px]">
              <Form.Item
                className="h-fit !mb-0"
                label={<label className="min-w-[77px]">Bill No </label>}
                name="bill_no"
              >
                <InputNumber
                  size="small"
                  tabIndex={5}
                  className="!min-w-full"
                  onChange={(e) => {
                    form.setFieldsValue({
                      bill_no: e + "",
                    });
                  }}
                  value={form.getFieldValue("bill_no")}
                />
              </Form.Item>
              <div className="grid grid-cols-[202px_1fr]  gap-[10px]">
                <Form.Item
                  className="h-fit !mb-0"
                  label="Bill Date"
                  name="bill_date"
                >
                  <DatePicker
                    size="small"
                    tabIndex={6}
                    className="!min-w-full"
                    value={
                      !!form.getFieldValue("bill_date")
                        ? dayjs(form.getFieldValue("bill_date"))
                        : null
                    }
                    onChange={(date) => {
                      console.log("date", date);

                      form.setFieldsValue({ bill_date: date });
                    }}
                  />
                </Form.Item>
                <Form.Item
                  className="h-fit !mb-0"
                  label="38 Date"
                  name="gstr_3b_date"
                >
                  <DatePicker
                    size="small"
                    className="!min-w-full"
                    value={
                      !!form.getFieldValue("gstr_3b_date")
                        ? dayjs(form.getFieldValue("gstr_3b_date"))
                        : null
                    }
                    onChange={(date) => {
                      form.setFieldsValue({
                        gstr_3b_date: date,
                      });
                    }}
                  />
                </Form.Item>
              </div>
            </div>
            <div className="grid grid-cols-[218px_184px] gap-[31px]">
              <Form.Item
                className="h-fit !mb-0"
                label={<label className="min-w-[77px]">Challan No </label>}
                name="challan_no"
              >
                <InputNumber
                  size="small"
                  className="!min-w-full"
                  tabIndex={7}
                  onChange={(e) => {
                    form.setFieldsValue({
                      challan_no: e + "",
                    });
                  }}
                  value={form.getFieldValue("challan_no")}
                />
              </Form.Item>

              <Form.Item
                className="h-fit !mb-0"
                label={<label className="w-[28px]">Date</label>}
                name="challan_date"
              >
                <DatePicker
                  size="small"
                  tabIndex={8}
                  className="!min-w-full"
                  value={
                    !!form.getFieldValue("challan_date")
                      ? dayjs(form.getFieldValue("challan_date"))
                      : null
                  }
                  onChange={(date) => {
                    form.setFieldsValue({
                      challan_date: date,
                    });
                  }}
                />
              </Form.Item>
            </div>
            <div className="grid grid-cols-[218px_1fr] gap-[31px] items-center">
              <Form.Item
                className="h-fit !mb-0 "
                label={<label className="min-w-[77px]">Order Ref No </label>}
                name="order_ref_no"
              >
                <InputNumber
                  size="small"
                  tabIndex={9}
                  onChange={(e) => {
                    form.setFieldsValue({
                      order_ref_no: e + "",
                    });
                  }}
                  value={form.getFieldValue("order_ref_no")}
                  className="!min-w-full"
                />
              </Form.Item>
              <div className="grid grid-cols-[184px_1fr] gap-[20px]">
                <Form.Item
                  className="h-fit !mb-0"
                  label={<label className="w-[28px]">Date</label>}
                  name="order_ref_date"
                >
                  <DatePicker
                    size="small"
                    tabIndex={10}
                    value={
                      !!form.getFieldValue("order_ref_date")
                        ? dayjs(form.getFieldValue("order_ref_date"))
                        : null
                    }
                    onChange={(date) => {
                      form.setFieldsValue({
                        order_ref_date: date,
                      });
                    }}
                    className="!min-w-full"
                  />
                </Form.Item>
                <div className="grid grid-cols-[76.2px_1fr] gap-0.5">
                  <Form.Item
                    className="h-fit !mb-0 "
                    label="Terms"
                    rules={[
                      {
                        type: "number",
                        max: 30,
                        message: "Terms cannot be greater than 30",
                      },
                    ]}
                    name="terms"
                  >
                    <InputNumber
                      size="small"
                      controls={false}
                      tabIndex={11}
                      onChange={(val) => {
                        form.setFieldsValue({
                          terms: val,
                        });
                      }}
                      min={0}
                      value={form.getFieldValue("terms")}
                      className="!max-w-[33px] p-1  [&_.ant-input-number-input-wrap_input]:!text-center
    [&_.ant-input-number-input-wrap_input]:!p-1"
                    />
                  </Form.Item>
                  <DatePicker
                    size="small"
                    value={
                      !!form.getFieldValue("terms_date")
                        ? dayjs(form.getFieldValue("terms_date"))
                        : null
                    }
                    onChange={(date) => {
                      form.setFieldsValue({
                        terms_date: date,
                      });
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-[200px_1fr] gap-4 items-center">
              <Form.Item
                className="h-fit !mb-0"
                label="E-Way Bill No."
                name="eway_bill_no"
              >
                <Input tabIndex={12} size="small" />
              </Form.Item>
            </div>
          </div>
        </div>
        {/* before Table */}
        <div className="flex flex-col gap-1">
          <Tabs defaultActiveKey="1" className="custom-table-wrapper erp-tabs">
            <TabPane tab="Particular" key="1">
              <div className="h-[180px]  mt-1 rounded-sm overflow-hidden erp-content-area">
                <Table
                  size="small"
                  dataSource={salesItem}
                  columns={salesColumns}
                  pagination={false}
                  bordered
                  rowKey="product_size_id"
                  className="custom-ant-table bg-[#e6e6d8]"
                  scroll={{ y: 130 }}
                />
              </div>
            </TabPane>

            <TabPane tab="General Details" key="2">
              <div> General Details</div>
            </TabPane>

            <TabPane tab="Multi Journal Posting" key="3">
              <div>Multi Journal Posting</div>
            </TabPane>
            <TabPane tab="Mapping against Bill" key="4">
              <div>Mapping against Bill</div>
            </TabPane>
            <TabPane tab="Direct Cash Expense" key="5">
              <div>Direct Cash Expense</div>
            </TabPane>
            <TabPane tab="Transport Details" key="6">
              <div>Transport Details</div>
            </TabPane>
          </Tabs>
        </div>
        {/* Memo Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
          <div className=" flex flex-col gap-1 w-full">
            <div className="grid grid-cols-1 gap-4">
              <Form.Item
                className="h-fit !mb-0"
                label={<label className="!w-[68px]">Memo</label>}
                name="memo"
              >
                <Input.TextArea
                  style={{ resize: "none" }}
                  rows={2}
                  size="small"
                  tabIndex={14}
                  value={form.getFieldValue("")}
                  onChange={(e) =>
                    form.setFieldsValue({ memo: e?.target?.value })
                  }
                  className="!w-[90.7%]"
                />
              </Form.Item>
            </div>
            <div className="grid grid-cols-[177px_122px] gap-4">
              <Form.Item
                className="h-fit !mb-0"
                label={<label className="!w-[68px]">Other Exp</label>}
                name="other_exp"
              >
                <InputNumber
                  size="small"
                  tabIndex={15}
                  value={form.getFieldValue("other_exp")}
                  onChange={(value) =>
                    form.setFieldsValue({ other_exp: value })
                  }
                  className="!w-full"
                />
              </Form.Item>
              <Form.Item
                className="h-fit !mb-0"
                label={<label>CD</label>}
                name="cd"
              >
                <InputNumber
                  size="small"
                  value={form.getFieldValue("cd")}
                  onChange={(value) => form.setFieldsValue({ cd: value })}
                  className="!w-full"
                />
              </Form.Item>
            </div>
            <div className="grid grid-cols-[176px_135px__135px_132px] gap-x-1 gap-y-1">
              <Form.Item
                className="h-fit !mb-0"
                label={<label className="!w-[68px]">GST On Amt</label>}
                name="gst_on_amt"
              >
                <InputNumber
                  size="small"
                  value={form.getFieldValue("")}
                  onChange={(value) =>
                    form.setFieldsValue({ gst_on_amt: value })
                  }
                  className="!w-full"
                />
              </Form.Item>
              <Form.Item
                className="h-fit !mb-0"
                label={<label>CGST </label>}
                name="cgst"
              >
                <InputNumber
                  size="small"
                  value={getTotalGST(salesItem, "cgst_percent")}
                  disabled
                  className="!w-full"
                />
              </Form.Item>
              <Form.Item
                className="h-fit !mb-0"
                label={<label className="w-[32px]">SGST</label>}
                name="sgst"
              >
                <InputNumber
                  size="small"
                  value={getTotalGST(salesItem, "sgst_percent")}
                  disabled
                  className="!w-full"
                />
              </Form.Item>
              <Form.Item
                className="h-fit !mb-0"
                label={<label className="w-[28px]">IGST</label>}
                name="igst"
              >
                <InputNumber
                  size="small"
                  value={getTotalGST(salesItem, "igst_percent")}
                  disabled
                  className="!w-full"
                />
              </Form.Item>
            </div>
            <div className="grid grid-cols-1">
              <div className="ml-[78.9px]">LASTBILL: 165</div>
            </div>
            <div className="grid grid-cols-1">
              <div className="ml-[78.9px]">AMOUNT: 2,576.00</div>
            </div>
          </div>
          <div className=" border border-gray-400 bg-[#e9eddf]">
            {/* Header */}
            <div className="text-center font-semibold text-sm border-b border-gray-400 py-1">
              Add / Less - Vat Tax Details
            </div>

            {/* Table */}
            <Table
              columns={columns}
              dataSource={data}
              pagination={false}
              size="small"
              tableLayout="fixed"
              scroll={{ y: 65 }}
              bordered
              className="custom-ant-table [&_th]:!rounded-none"
            />
          </div>
        </div>
        <div className=" flex flex-col gap-1">
          <div className="grid grid-cols-1 md:grid-cols-[500px_1fr] gap-8">
            <div>
              <Form.Item
                className="h-fit !mb-0 "
                label={<label className="!w-[68px]">RCM</label>}
                name="rcm"
              >
                <Select
                  size="small"
                  className="max-w-[180px]"
                  value={form.getFieldValue("rcm")}
                  onChange={(value) => form.setFieldsValue({ rcm: value })}
                >
                  {rcmOptions?.map((d: string) => {
                    return <Select.Option value={d}>{d}</Select.Option>;
                  })}
                </Select>
              </Form.Item>
            </div>
            <div className="grid grid-cols-[_176.17px_274px_166.17px] gap-2 justify-end ">
              <div className="flex flex-col gap-1">
                <Form.Item
                  className="h-fit !mb-0"
                  label={<label className="w-[66px]">Cash Received</label>}
                  name="cash_received"
                >
                  <InputNumber
                    size="small"
                    tabIndex={18}
                    value={form?.getFieldValue("cash_received")}
                    onChange={(val) =>
                      form.setFieldsValue({ cash_received: val })
                    }
                    className="!w-full"
                  />
                </Form.Item>
                <Form.Item
                  className="h-fit !mb-0"
                  label={<label className="w-[66px]">Total Weight</label>}
                  name="total_weight"
                >
                  <InputNumber
                    size="small"
                    value={form?.getFieldValue("total_weight")}
                    onChange={(val) =>
                      form.setFieldsValue({ total_weight: val })
                    }
                    className="!w-full"
                  />
                </Form.Item>
                <Form.Item
                  className="h-fit !mb-0"
                  label={<label className="w-[66px]">Net Balance</label>}
                  name="net_balance"
                >
                  <InputNumber
                    size="small"
                    value={form?.getFieldValue("net_balance")}
                    onChange={(val) =>
                      form.setFieldsValue({ net_balance: val })
                    }
                    className="!w-full"
                  />
                </Form.Item>
              </div>
              <div>
                <Form.Item
                  className="h-fit !mb-0"
                  label="Sub Total Amt"
                  name="sub_total_amount"
                >
                  <InputNumber
                    size="small"
                    value={form?.getFieldValue("sub_total_amount")}
                    onChange={(val) =>
                      form.setFieldsValue({ sub_total_amount: val })
                    }
                    className="!w-full"
                  />
                </Form.Item>
              </div>
              <div className="flex flex-col gap-1">
                <Form.Item
                  className="h-fit !mb-0"
                  label={<label className="w-[65px]">Add/Less</label>}
                  name="add_less_amount"
                >
                  <InputNumber
                    size="small"
                    value={form?.getFieldValue("add_less_amount")}
                    onChange={(val) =>
                      form.setFieldsValue({ add_less_amount: val })
                    }
                  />
                </Form.Item>
                <Form.Item
                  className="h-fit !mb-0"
                  label={<label className="w-[65px]">Round Off</label>}
                  name="round_off"
                >
                  <InputNumber
                    size="small"
                    tabIndex={16}
                    value={form?.getFieldValue("round_off")}
                    onChange={(val) => form.setFieldsValue({ round_off: val })}
                  />
                </Form.Item>
                <Form.Item
                  className="h-fit !mb-0"
                  label={<label className="w-[65px]">Net Amt</label>}
                  name="net_amount"
                >
                  <InputNumber
                    size="small"
                    value={form?.getFieldValue("net_amount")}
                    onChange={(val) => form.setFieldsValue({ net_amount: val })}
                  />
                </Form.Item>
              </div>
            </div>
          </div>

          {/* Totals and Payments */}

          <div className=" grid grid-cols-1 md:grid-cols-[400px_1fr] gap-8">
            <div>
              <h3>GST Tax Summary</h3>
              {/* Grid for checkbox */}
              <div className="flex flex-wrap gap-[2px] gap-y-0">
                <Form.Item className="h-fit !mb-0" name="print_bill">
                  <Checkbox
                    checked={form.getFieldValue("print_bill")}
                    onChange={(e) =>
                      form.setFieldsValue({ print_bill: e.target.checked })
                    }
                    className="ant-checkbox-custom"
                  >
                    Print Bill
                  </Checkbox>
                </Form.Item>
                <Form.Item className="h-fit !mb-0" name="original_bill">
                  <Checkbox
                    checked={form.getFieldValue("original_bill")}
                    onChange={(e) =>
                      form.setFieldsValue({
                        original_bill: e?.target?.checked,
                      })
                    }
                    className="ant-checkbox-custom"
                  >
                    Ori.
                  </Checkbox>
                </Form.Item>
                <Form.Item className="h-fit !mb-0" name="duplicate_bill">
                  <Checkbox
                    checked={form.getFieldValue("duplicate_bill")}
                    onChange={(e) =>
                      form.setFieldsValue({
                        duplicate_bill: e?.target?.checked,
                      })
                    }
                    className="ant-checkbox-custom"
                  >
                    Dup.
                  </Checkbox>
                </Form.Item>
                <Form.Item className="h-fit !mb-0" name="triplicate_bill">
                  <Checkbox
                    checked={form.getFieldValue("triplicate_bill")}
                    onChange={(e) =>
                      form.setFieldsValue({
                        triplicate_bill: e?.target?.checked,
                      })
                    }
                    className="ant-checkbox-custom"
                  >
                    Trip.
                  </Checkbox>
                </Form.Item>
                <Form.Item className="h-fit !mb-0" name="fourth_copy_bill">
                  <Checkbox
                    checked={form.getFieldValue("fourth_copy_bill")}
                    onChange={(e) =>
                      form.setFieldsValue({
                        fourth_copy_bill: e?.target?.checked,
                      })
                    }
                    className="ant-checkbox-custom"
                  >
                    Fort.
                  </Checkbox>
                </Form.Item>
              </div>
              <div className="flex flex-wrap gap-[2px] gap-y-0">
                <Form.Item className="h-fit !mb-0" name="print_ac_balance">
                  <Checkbox
                    checked={form.getFieldValue("print_ac_balance")}
                    onChange={(e) =>
                      form.setFieldsValue({
                        print_ac_balance: e?.target?.checked,
                      })
                    }
                    className="ant-checkbox-custom"
                  >
                    Print A/C Balance
                  </Checkbox>
                </Form.Item>
                <Form.Item className="h-fit !mb-0" name="to_excel_file">
                  <Checkbox
                    checked={form.getFieldValue("to_excel_file")}
                    onChange={(e) =>
                      form.setFieldsValue({
                        to_excel_file: e?.target?.checked,
                      })
                    }
                    className="ant-checkbox-custom"
                  >
                    To Excel File
                  </Checkbox>
                </Form.Item>
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <Form.Item
                className="h-fit !mb-0 !w-[304px]"
                label="TCS A/c.: TCS PAYABLE A/C. | TCS/TDS:"
                name="tcs_tds"
              >
                <Select
                  size="small"
                  tabIndex={17}
                  onChange={(value) => {
                    form.setFieldsValue({
                      tcs_tds: !!value ? value : "",
                    });
                  }}
                  value={form.getFieldValue("tcs_tds")}
                >
                  {tcsTdsOptions?.map((d: string) => {
                    return (
                      <Select.Option size="small" value={d}>
                        {d}
                      </Select.Option>
                    );
                  })}
                </Select>
              </Form.Item>
              <div className="w-[274px] grid grid-cols-[100px_88px_70px] gap-2">
                <Form.Item
                  className="h-fit !mb-0"
                  label="TCS %"
                  name="tcs_tds_percentage"
                >
                  <InputNumber
                    size="small"
                    value={form?.getFieldValue("tcs_tds_percentage")}
                    onChange={(val) =>
                      form.setFieldsValue({ tcs_tds_percentage: val })
                    }
                    className="!w-[56px]"
                  />
                </Form.Item>
                <Form.Item className="h-fit !mb-0" name="tcs_tds_amount">
                  <InputNumber
                    size="small"
                    value={form?.getFieldValue("tcs_tds_amount")}
                    onChange={(val) =>
                      form.setFieldsValue({ tcs_tds_amount: val })
                    }
                  />
                </Form.Item>
                <Form.Item name="tcs_tds_total_amount" className="!mb-0">
                  <InputNumber
                    size="small"
                    value={form?.getFieldValue("tcs_tds_total_amount")}
                    onChange={(val) =>
                      form.setFieldsValue({ tcs_tds_total_amount: val })
                    }
                    className="!w-[70px]"
                  />
                </Form.Item>
              </div>
              <Form.Item label="Net Payable" className="!mb-0">
                <InputNumber
                  readOnly
                  size="small"
                  value={getNetPayable()}
                  onChange={(val) =>
                    form.setFieldsValue({ tcs_tds_total_amount: val })
                  }
                />
              </Form.Item>
            </div>
          </div>
        </div>
        {/* Checkboxes and Buttons */}
        <div>
          <Button
            size="small"
            key="Save"
            disabled={(getNetPayable() || 0) === 0}
            type="primary"
            htmlType="submit"
          >
            Save
          </Button>
        </div>
        {/* Modals */}
        <Modal
          title="Product List"
          closable={{ "aria-label": "Custom Close Button" }}
          open={isModalOpen}
          // onOk={handleOk}
          okButtonProps={{ disabled: !selectSize?.newId }}
          onCancel={toggleSizeModal}
          footer={
            typeProduct === "list"
              ? [
                  <Button
                    key="reset"
                    onClick={() => setTypeProduct("add")}
                    type="primary"
                  >
                    New
                  </Button>,
                  <Button
                    key="modify"
                    disabled={
                      !!!selectProduct?.id &&
                      typeof selectProduct?.id !== "string"
                    }
                    onClick={() => setTypeProduct("edit")}
                  >
                    Modify
                  </Button>,
                  <Button
                    key="Ok"
                    color="cyan"
                    disabled={!!!selectProduct?.id}
                    variant="solid"
                    onClick={handleProductOk}
                  >
                    Ok
                  </Button>,
                  <Button key="Exit" danger onClick={toggleAccountSizeModal}>
                    Exit
                  </Button>,
                ]
              : []
          }
        >
          {typeProduct === "list" && (
            <div className="p-4 bg-gray-100 min-h-screen">
              <CommonSearch apiCall={fetchProductList} title="product" />
              <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
                <div className="overflow-auto max-h-[70vh]">
                  <table className="min-w-full text-sm border-collapse">
                    <thead className="bg-gray-200 text-gray-700 sticky top-0">
                      <tr>
                        <th className="border px-2 py-1 text-left w-12">#</th>
                        <th className="border px-2 py-1 text-left">
                          Item Name
                        </th>
                        <th className="border px-2 py-1 text-left">Category</th>
                        <th className="border px-2 py-1 text-center">
                          HSN/SAC
                        </th>
                        <th className="border px-2 py-1 text-center">
                          Gst Per
                        </th>
                        <th className="border px-2 py-1 text-center">MRP</th>
                        <th className="border px-2 py-1 text-center">
                          Retail Price
                        </th>
                        <th className="border px-2 py-1 text-center">Stock</th>
                      </tr>
                    </thead>
                    <tbody>
                      {productList?.map((product: any, index: number) => {
                        const gst = getGST(product?.gst, "Jobwork");
                        return (
                          <tr
                            key={product?.id}
                            className={
                              selectProduct?.id === product?.id
                                ? "bg-blue-200"
                                : ""
                            }
                            onClick={() => {
                              setSelectProduct({
                                ...product,
                                pid: selectProduct?.pid,
                              });
                              setSelectProductData(product);
                            }}
                            onDoubleClick={() => {
                              const gst = getGST(
                                product?.product_gst,
                                "Jobwork"
                              );
                              const updateData = salesItem?.map((row) => {
                                if (row?.id === selectProduct?.pid) {
                                  return {
                                    ...row,
                                    id: product?.id,
                                    description: product?.product_name,
                                    product_size_id:
                                      product?.product_sizes?.at(0)?.id + "",
                                    size:
                                      product?.product_sizes?.at(0)?.size
                                        ?.description || "",
                                    sizeList: product?.product_sizes,
                                    box: 0,
                                    pcs: 0,
                                    qty: 0,
                                    uom: "",
                                    gross_rate: 0,
                                    scm_percent: 0,
                                    disc1_percent: 0,
                                    disc2_percent: 0,
                                    basic_rate: 0,
                                    cgst_percent:
                                      form.getFieldValue("tax_type") ===
                                        "Local" && gst?.cgst_percent
                                        ? +gst?.cgst_percent
                                        : 0,
                                    cgst_amount: 0,
                                    sgst_percent:
                                      form.getFieldValue("tax_type") ===
                                        "Local" && !!gst?.sgst_percent
                                        ? +gst?.sgst_percent
                                        : 0,
                                    sgst_amount: 0,
                                    igst_percent:
                                      form.getFieldValue("tax_type") !==
                                        "Local" && !!gst?.igst_percent
                                        ? +gst?.igst_percent
                                        : 0,
                                    igst_amount: 0,
                                    amount: 0,
                                    remark: "",
                                  };
                                }
                                return row;
                              });
                              setSalesItem(updateData as SalesItem[]);
                              toggleSizeModal();
                            }}
                          >
                            <td className="border px-2 py-1 text-center">
                              {index + 1}
                            </td>
                            <td className="border px-2 py-1">
                              {product?.product_name}
                            </td>
                            <td className="border px-2 py-1">
                              {product?.category?.description}
                            </td>
                            <td className="border px-2 py-1 text-center">
                              {gst?.hsn_sac}
                            </td>
                            <td className="border px-2 py-1 text-center">
                              {gst?.gst_percent}
                            </td>
                            <td className="border px-2 py-1 text-right">
                              {product?.product_sizes?.at(0)?.mrp}
                            </td>
                            <td className="border px-2 py-1 text-right">
                              {product?.product_sizes?.at(0)?.retail_price}
                            </td>
                            <td className="border px-2 py-1 text-right">
                              {product?.product_sizes?.at(0)?.opening_stock_qty}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
          {["add", "edit"]?.includes(typeProduct) && (
            <CreateProductForm
              mode={typeProduct}
              toggleModel={() => {
                setTypeProduct("list");
                fetchProductList(0, 100);
              }}
              slug={selectProductData?.slug}
            />
          )}
        </Modal>
        <Modal
          title={type === "list" ? "Account List" : "Add Account"}
          closable={{ "aria-label": "Custom Close Button" }}
          open={isAccountModalOpen}
          onOk={handleAccountOk}
          okButtonProps={{ disabled: !selectSize?.newId }}
          onCancel={toggleAccountSizeModal}
          footer={
            type === "list"
              ? [
                  <Button
                    key="New"
                    onClick={() => setType("add")}
                    type="primary"
                  >
                    New
                  </Button>,
                  <Button
                    key="Modify"
                    disabled={!selectAccountData?.account_id}
                    onClick={() => handleEdit(selectAccountData?.account_id)}
                  >
                    Modify
                  </Button>,
                  <Button
                    key="save"
                    color="cyan"
                    disabled={!!!selectAccountData?.account_id}
                    variant="solid"
                    onClick={handleAccountOk}
                  >
                    Ok
                  </Button>,
                  <Button key="close" danger onClick={toggleAccountSizeModal}>
                    Exit
                  </Button>,
                ]
              : []
          }
        >
          {type === "list" && (
            <div className="p-4 bg-gray-100 min-h-screen">
              <CommonSearch apiCall={fetchAccount} title="account" />
              <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
                <div className="overflow-auto max-h-[70vh]">
                  <table className="min-w-full text-sm border-collapse">
                    <thead className="bg-gray-200 text-gray-700 sticky top-0">
                      <tr>
                        <th className="border px-2 py-1 text-left">
                          Account Name
                        </th>
                        <th className="border px-2 py-1 text-left">Mobile</th>
                        <th className="border px-2 py-1 text-center">Area</th>
                        <th className="border px-2 py-1 text-center">
                          Address
                        </th>
                        <th className="border px-2 py-1 text-center">
                          Balance
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {accountList?.map((account: any, index: number) => {
                        return (
                          <tr
                            className={`${
                              selectAccountData?.account_id === account?.id
                                ? "bg-blue-200"
                                : ""
                            }`}
                            onClick={() => {
                              setSelectAccountData({
                                account_id: account?.id,
                                account_name: account?.name,
                                address: account?.address_line_1,
                                account_balance: +account?.opening_balance,
                                mobile: account?.mobile,
                                state: account?.state_id,
                                reg_type: "Regular",
                              });
                            }}
                            onDoubleClick={() => {
                              form.setFieldsValue({
                                account_id: account?.id,
                                account_name: account?.name,
                                address: account?.address_line_1,
                                account_balance: +account?.opening_balance,
                                mobile: account?.mobile,
                                state: account?.state_id,
                                reg_type: "Regular",
                              });
                              toggleAccountSizeModal();
                            }}
                            key={index}
                          >
                            <td className="border px-2 py-1">
                              {account?.name}
                            </td>
                            <td className="border px-2 py-1">
                              {account?.mobile}
                            </td>
                            <td className="border px-2 py-1 text-center">
                              {account?.area}
                            </td>
                            <td className="border px-2 py-1 text-center">
                              {account?.address_line_1}
                            </td>
                            <td className="border px-2 py-1 text-center">
                              {account?.opening_balance}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
          {["add", "edit"]?.includes(type) && (
            <AccountPage
              toggleModel={() => {
                setType("list");
                setSelectAccountData({ account_id: "", account_name: "" });
                fetchAccount(0, 100);
              }}
              setInitialValues={setInitialValues}
              initialValues={initialValues}
            />
          )}
        </Modal>
      </Form>
    </div>
  );
};

export default SaleRegisterForm;
