"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import SidebarItem from "@/components/Sidebar/SidebarItem";
import ClickOutside from "@/components/ClickOutside";
import useLocalStorage from "@/hooks/useLocalStorage";
import {
  Home01Icon,
  Home05Icon,
  AiUserIcon,
  PermanentJobIcon,
  WorkHistoryIcon,
  CheckListIcon,
  DashboardSpeed01Icon,
  AnalyticsUpIcon,
  BankIcon,
  DiscoverCircleIcon,
  MoneyReceiveCircleIcon,
  AccountSetting01Icon,
  LaborIcon,
  SaleTag01Icon,
  UserAccountIcon,
  UserSettings01Icon,
} from "hugeicons-react";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (arg: boolean) => void;
}

const homeMenuItem = {
  icon: <Home01Icon size={24} color={"white"} />,
  label: "Home",
  route: "/",
};

const menuGroups = [
  {
    name: "Investment Planning",
    menuItems: [
      //TODO: create a dashboard after reports are done and we know what metrics are important
      // {
      //   icon: <DashboardSpeed01Icon size={24} color={"white"} />,
      //   label: "Dashboard",
      //   route: "#",
      // },
      {
        icon: <CheckListIcon size={24} color={"white"} />,
        label: "Investment Plan",
        route: "/investment-plan",
      },
      {
        icon: <AiUserIcon size={24} color={"white"} />,
        label: "Investor",
        route: "/investor",
      },
      {
        icon: <Home05Icon size={24} color={"white"} />,
        label: "Property",
        route: "/property",
      },
      //TODO: add SOP and Gearing report once master data is live
      // {
      //   icon: <DiscoverCircleIcon size={24} color={"white"} />,
      //   label: "SOP",
      //   route: "/calendar",
      // },
      // {
      //   icon: <AnalyticsUpIcon size={24} color={"white"} />,
      //   label: "Gearing Report",
      //   route: "/gearing-report",
      // },
    ],
  },
  //TODO: Add this soon
  // {
  //   // name: "Financing",
  //   menuItems: [
  //     {
  //       icon: <BankIcon size={24} color={"white"} />,
  //       label: "Financing",
  //       route: "#",
  //       children: [
  //         { label: "Loans", route: "/ui/buttons" },
  //         { label: "Loan repayments", route: "/ui/buttons" },
  //         { label: "Rental Income", route: "/ui/buttons" },
  //         { label: "Rental Expenses", route: "/ui/buttons" },
  //         { label: "Upfront costs", route: "/ui/alerts" },
  //       ],
  //     },
  //     {
  //       icon: <MoneyReceiveCircleIcon size={24} color={"white"} />,
  //       label: "Brokerage",
  //       route: "#",
  //       children: [
  //         { label: "Lenders", route: "/ui/alerts" },
  //         { label: "Brokers", route: "/ui/buttons" },
  //         { label: "Brokerage firms", route: "/ui/buttons" },
  //       ],
  //     },
  //   ],
  // },
  {
    name: "Real Estate",
    menuItems: [
      {
        icon: <PermanentJobIcon size={24} color={"white"} />,
        label: "Agency",
        route: "/agency",
      },
      {
        icon: <WorkHistoryIcon size={24} color={"white"} />,
        label: "Agent",
        route: "/agent",
      },
      // {
      //   icon: <WorkHistoryIcon size={24} color={"white"} />,
      //   label: "Todo",
      //   route: "/todo",
      // },
      {
        icon: <LaborIcon size={24} color={"white"} />,
        label: "Developer",
        route: "/developer",
      },
      {
        icon: <SaleTag01Icon size={24} color={"white"} />,
        label: "Real estate project",
        route: "/project",
      },
    ],
  },
  //TODO: once we monetize the system with other agencies I will own this section as System Admin
  {
    name: "System Admin",
    // name: "Settings",
    menuItems: [
      {
        icon: <UserAccountIcon size={24} color={"white"} />,
        label: "Account",
        route: "/account",
      },
      {
        icon: <UserSettings01Icon size={24} color={"white"} />,
        label: "Membership",
        route: "/membership",
      },
    ],
  },
];

const Sidebar = ({ sidebarOpen, setSidebarOpen }: SidebarProps) => {
  const pathname = usePathname();
  const [pageName, setPageName] = useLocalStorage("selectedMenu", "dashboard");

  return (
    <ClickOutside onClick={() => setSidebarOpen(false)}>
      <aside
        className={`fixed left-0 top-0 z-9999 flex h-screen w-72.5 flex-col overflow-y-hidden bg-black duration-300 ease-linear dark:bg-boxdark lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* <!-- SIDEBAR HEADER --> */}
        <div className="flex items-center justify-between gap-2 px-6 py-5.5 lg:py-6.5">
          <Link href="/" className="flex items-center gap-2">
            <Image
              width={32}
              height={32}
              src={"/images/logo/logo-new.svg"}
              alt="Logo"
              priority
            />
            <span className="text-2xl font-semibold text-white">MyGearing</span>
          </Link>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-controls="sidebar"
            className="block lg:hidden"
          >
            <svg
              className="fill-current"
              width="20"
              height="18"
              viewBox="0 0 20 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19 8.175H2.98748L9.36248 1.6875C9.69998 1.35 9.69998 0.825 9.36248 0.4875C9.02498 0.15 8.49998 0.15 8.16248 0.4875L0.399976 8.3625C0.0624756 8.7 0.0624756 9.225 0.399976 9.5625L8.16248 17.4375C8.31248 17.5875 8.53748 17.7 8.76248 17.7C8.98748 17.7 9.17498 17.625 9.36248 17.475C9.69998 17.1375 9.69998 16.6125 9.36248 16.275L3.02498 9.8625H19C19.45 9.8625 19.825 9.4875 19.825 9.0375C19.825 8.55 19.45 8.175 19 8.175Z"
                fill=""
              />
            </svg>
          </button>
        </div>
        {/* <!-- SIDEBAR HEADER --> */}

        <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
          {/* <!-- Sidebar Menu --> */}
          <nav className="mt-5 px-4 py-4 lg:mt-9 lg:px-6">
            <ul className="mb-6 flex flex-col gap-1.5">
              <SidebarItem
                item={homeMenuItem}
                pageName={pageName}
                setPageName={setPageName}
              />
            </ul>
            {menuGroups.map((group, groupIndex) => (
              <div key={groupIndex}>
                <h3 className="mb-4 ml-4 text-sm font-semibold text-bodydark2">
                  {group.name}
                </h3>

                <ul className="mb-6 flex flex-col gap-1.5">
                  {group.menuItems.map((menuItem, menuIndex) => (
                    <SidebarItem
                      key={menuIndex}
                      item={menuItem}
                      pageName={pageName}
                      setPageName={setPageName}
                    />
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          {/* <!-- Sidebar Menu --> */}
        </div>
      </aside>
    </ClickOutside>
  );
};

export default Sidebar;
