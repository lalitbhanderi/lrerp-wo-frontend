// components/layout/DashboardHeader.tsx
'use client';

import { Layout, theme } from 'antd';


const { Header } = Layout;

type DashboardHeaderProps = {
  onMenuClick: () => void; // Function to open the mobile drawer
};

export const DashboardHeader = ({ onMenuClick }: DashboardHeaderProps) => {
  return (
    <Header style={{ background: "#141414" }} />
  );
};