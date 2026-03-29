// app/root-layout.tsx
"use client";

import { AntdRegistry } from "@ant-design/nextjs-registry";
import { StyleProvider } from "@ant-design/cssinjs";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AntdRegistry>
          <StyleProvider hashPriority="high">{children}</StyleProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
