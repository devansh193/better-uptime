import { RouteLayout } from "@/modules/common-routes/layout";
import React from "react";

interface Props {
  children: React.ReactNode;
}

const Layout = ({ children }: Props) => {
  return (
    <div>
      <RouteLayout>{children}</RouteLayout>
    </div>
  );
};
export default Layout;
