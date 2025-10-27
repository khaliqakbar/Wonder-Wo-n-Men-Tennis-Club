"use client";

import {
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function NavUser() {

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <Button className="w-full">
          <LogOut />
          Log Out
        </Button>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
