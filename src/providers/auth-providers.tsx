"use client";

import { useState } from "react";
import { AuthContext } from "@/context/auth-context";
import type { TUserLoginSchema } from "@/libs/schema";
import type { TUser } from "@/libs/types";

export default function AuthProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<TUser | null>(null);

  const login = async ({ email, password }: TUserLoginSchema) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      console.log(data);
      if (response.ok) {
        setUser(data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const logout = () => setUser(null);
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
