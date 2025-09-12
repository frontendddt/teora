"use client";

import '@ant-design/v5-patch-for-react-19';
import { signOut } from "next-auth/react";
import { usePathname } from "next/navigation"; 
import Sidebar from "@/component_admin/Siderbar";
import BootstrapClient from "@/components/bootstrap/BootstrapClient";
import { CiLogout } from "react-icons/ci";

export default function AdminClientLayout({ children }) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login";

  const handleLogout = () => {
    signOut({ callbackUrl: "/admin/login" });
  };

  return (
    <>
      {!isLoginPage ? (
        <div className="main_wrapper">
          <Sidebar />

          <div className="page-wrapper">
            <div className="logout_header header_logos corporateBg d-flex justify-content-end">
              <button className="logout_admin" type="button" onClick={handleLogout}>
                <CiLogout />
                <span>Logout</span>
              </button>
            </div>
            <div className="content-wrapper">{children}</div>
          </div>
        </div>
      ) : (
        <main>{children}</main>
      )}
      <BootstrapClient />
    </>
  );
}
