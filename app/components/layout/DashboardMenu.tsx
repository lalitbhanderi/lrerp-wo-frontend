
import { DesktopOutlined, FileOutlined, PieChartOutlined, TeamOutlined, UserOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Menu } from 'antd';
import React from 'react';

type MenuItem = Required<MenuProps>['items'][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
  } as MenuItem;
}

export const DashboardMenu: React.FC = () => {
    
const items: MenuItem[] = [
  // TRANSACTION
  getItem(
    <div className="flex flex-col items-center justify-center h-20 w-full text-gray-300 text-[11px] gap-1">
      <DesktopOutlined className="text-[20px]" />
      <span style={{ display: "contents" }}>Transaction</span>
    </div>,
    "transaction",
    null,
    [
      getItem("Cash", "t_cash"),
      getItem("Bank", "t_bank"),
      getItem("Journal", "t_journal"),
      getItem("Quotation / Estimate", "t_quotation"),

      // Sales submenu
      getItem(
        "Sales",
        "t_sales",
        null,
        [
          getItem("Sale Register", "t_sr"),
          getItem("Sale Accounting Invoice", "t_sai"),
          getItem("Labour/Service Income Register", "t_lsir"),
        ]
      ),

      getItem("Credit Notes", "t_cn"),
      getItem("Purchase", "t_purchase"),
      getItem("Debit Notes", "t_dn"),
      getItem("Stock Rectification", "t_sr2"),
      getItem("Delivery Report Entry", "t_dre"),
      getItem("Order Form Printing", "t_ofp"),
    ]
  ),

  // CREATE
  getItem(
    <div className="flex flex-col items-center justify-center h-20 w-full text-gray-300 text-[11px] gap-1">
      <UserOutlined className="text-[20px]" />
      <span style={{ display: "contents" }}>Create</span>
    </div>,
    "create",
    null,
    [
      getItem("Account", "c_account"),
      getItem("Broker / Salesmen", "c_broker"),
      getItem("Transporter / Delivery Partner", "c_transport"),
      getItem("Broker / Salesmen Config.", "c_broker_cfg"),
      getItem("Finance Company", "c_finance"),

      // Master Common
      getItem("Master Common", "c_master_common"),

      // Inventory submenu
      getItem(
        "Inventory",
        "c_inventory",
        null,
        [
          getItem("Product", "c_prod"),
          getItem("Multi-Product", "c_multi_prod"),
          getItem("Product Size", "c_prod_size"),
          getItem("Group", "c_group"),
          getItem("Category", "c_category"),
          getItem("Sub Category", "c_sub_cat"),
        ]
      ),

      getItem("Scheme & Rates", "c_scheme"),
      getItem("Taxes & Other", "c_taxes"),
      getItem("Opening", "c_opening"),
      getItem("Merging", "c_merging"),
      getItem("Account Groups", "c_acc_grp"),
    ]
  ),

  // FILE
  getItem(
    <div className="flex flex-col items-center justify-center h-20 w-full text-gray-300 text-[11px] gap-1">
      <FileOutlined className="text-[20px]" />
      <span style={{ display: "contents" }}>File</span>
    </div>,
    "file",
    null,
    [
      getItem("Open Company", "f_open_company"),
      getItem("New Company", "f_new_company"),

      // User submenu
      getItem(
        "User",
        "f_user",
        null,
        [
          getItem("Create Template", "f_ut1"),
          getItem("Assign Template", "f_ut2"),
          getItem("Bind", "f_ut3"),
          getItem("Set Limits", "f_ut4"),
          getItem("User Config", "f_ut5"),
          getItem("Create", "f_uc1"),
          getItem("Edit", "f_uc2"),
          getItem("Change Password", "f_uc3"),
          getItem("Delete", "f_uc4"),
        ]
      ),

      getItem("Exit", "f_exit"),
    ]
  ),

   // REPORT
  getItem(
    <div className="flex flex-col items-center justify-center h-20 w-full text-gray-300 text-[11px] gap-1">
      <PieChartOutlined className="text-[20px]" />
      <span style={{ display: "contents" }}>Report</span>
    </div>,
    "report",
    null,
    [
      getItem("Quick A/c. Access", "r1"),
      getItem("Quick Product Access", "r2"),
      getItem("Ledgers", "r3"),
      getItem("Master List", "r4"),
      getItem("Registers", "r5"),
      getItem("Stock", "r6"),
      getItem("Daily & Monthly Analysis", "r7"),

      // Listing (submenu)
      getItem(
        "Listing",
        "listing",
        null,
        [
          // Outstanding submenu
          getItem(
            "Outstanding",
            "l_outstanding",
            null,
            [
              getItem("Outstanding", "l_o1"),
              getItem("Outstanding (Age-wise)", "l_o2"),
              getItem("Outstanding Interest", "l_o3"),
              getItem("Outstanding Monthwise", "l_o4"),
              getItem("Debtors List", "l_o5"),
              getItem("Book Debts List", "l_o6"),
            ]
          ),
          getItem("Payable", "l_payable"),
          getItem("Tax Register", "l_tax"),
          getItem("Payment Received", "l_pr"),
          getItem("Payment Paid", "l_pp"),
          getItem("Sale Above/Below Amount", "l_sale_ab"),
          getItem("Purchase Above/Below Amount", "l_pur_ab"),
        ]
      ),

      getItem("Statement", "r_statement"),
      getItem("Certificate", "r_certificate"),
      getItem("Broker Analysis", "r_broker"),
    ]
  ),
];





  return (
    // className="hidden md:block" // The core responsive class
    <>
        <div className="p-10">LR ERP</div>
        <Menu theme="dark" defaultSelectedKeys={['1']} mode="inline" items={items} />
        </>
      
  );
};