"use client";

import { Layout } from "antd";
import { DashboardMenu } from "../components/layout/DashboardMenu";
const { Header, Sider, Content, Footer } = Layout;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider collapsed={true}>
        <div className="demo-logo-vertical" />
        <DashboardMenu />
      </Sider>

      <Layout>
        <Header style={{ background: "#141414", padding: 0 }} />

        <Content className="p-4">{children}</Content>

        <Footer style={{ textAlign: "center" }}>
          Ant Design ©{new Date().getFullYear()} Created by Ant UED
        </Footer>
      </Layout>
    </Layout>
  );
}
