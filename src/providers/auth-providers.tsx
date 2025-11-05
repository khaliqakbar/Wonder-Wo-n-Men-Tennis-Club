"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AuthContext } from "@/context/auth-context";
import type { TUserLoginSchema } from "@/libs/schema";
import type { TUser } from "@/libs/types";
import { getAccessTokenFromCookie, getUserDataFromSessionStorage, removeAccessTokenFromCookie, removeUserDataFromSessionStorage, setAccessTokenInCookie, setUserDataInSessionStorage } from "@/libs/utils";

export default function AuthProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<TUser | null>(null);
  const [authenticated, setAuthenticated] = useState<boolean>(false);
  const [token, setToken] = useState<string>("")

  const router = useRouter();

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

      if (!response.ok || !data.success) {
        toast.error("Email atau password salah");
        return;
      }

      const {
        token,
        data: userData
      } = data;

      setAccessTokenInCookie(token);
      setUserDataInSessionStorage(userData)
      setUser(data.data);
      setToken(token)
      setAuthenticated(true);


      router.push('/admin')
      toast.success(`Selamat datang, ${userData.name}!`);
    } catch (error) {
      console.error(error)
      toast.error("Terjadi kesalahan saat mencoba login");
    }
  };

  const logout = () => {
    removeAccessTokenFromCookie()
    removeUserDataFromSessionStorage()
    setUser(null);
    setAuthenticated(false);
    setToken("")
    toast.success("Berhasil logout");
    router.push('/')
  };

  useEffect(() => {
    const storedUser = getUserDataFromSessionStorage()
    const storedToken = getAccessTokenFromCookie();

    if (storedUser && storedToken) {
      setUser(storedUser);
      setAuthenticated(true);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, authenticated, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
