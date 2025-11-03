"use client";

import {
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useAuth } from "@/context/auth-context";

export function NavUser() {
  const { logout } = useAuth()

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <Button onClick={() => logout()} className="w-full">
          <LogOut />
          Log Out
        </Button>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
