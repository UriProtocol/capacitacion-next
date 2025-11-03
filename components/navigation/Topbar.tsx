// components/Topbar.tsx
"use client";

import { useAuth } from "@/hooks/auth";
import { Avatar, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Navbar, NavbarContent } from "@heroui/react";
import { useRouter } from "next/navigation";

export default function Topbar() {
  const router = useRouter();

  const {logout, user} = useAuth()

  const handleLogout = () => {
    logout()
  };

  return (
    <Navbar maxWidth="full" className="border-b border-divider bg-content2 px-6">
      <NavbarContent justify="end">
        <div className="flex flex-col text-end">
            <p className=" text-sm">{user?.name}</p>
            <p className=" text-xs opacity-50">{user?.email}</p>
        </div>
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              as="button"
              size="sm"
              className="cursor-pointer"
            />
          </DropdownTrigger>
          <DropdownMenu aria-label="User menu">
            <DropdownItem key="logout" color="danger" onPress={handleLogout}>
              Logout
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>
    </Navbar>
  );
}
