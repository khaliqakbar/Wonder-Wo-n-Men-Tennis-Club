import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "../ui/button";
import Link from "next/link";

const navlink = [
  { title: "Beranda", link: "/" },
  { title: "Kegiatan", link: "/kegiatan" },
  { title: "Turnamen", link: "/turnamen" },
  { title: "Tentang Kami", link: "/tentang-kami" },
  { title: "Galeri", link: "/galeri" },
  { title: "Kontak", link: "/kontak" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        {/* 🌿 Logo - kiri */}
        <div className="space-y-1">
          <h3 className="text-2xl font-extrabold bg-gradient-to-r from-green-600 to-lime-500 dark:from-yellow-500 dark:to-green-400 bg-clip-text text-transparent">
            Wonder Wo 'n Men
          </h3>
        </div>

        {/* 🧭 Navigasi - tengah */}
        <div className="flex justify-center flex-1">
          <NavigationMenu>
            <NavigationMenuList className="flex space-x-4">
              {navlink.map((item) => (
                <NavigationMenuItem key={item.title}>
                  <NavigationMenuLink asChild>
                    <Link
                      href={item.link}
                      className={`${navigationMenuTriggerStyle()} 
                        text-gray-700 font-medium 
                        hover:!text-green-600 hover:bg-yellow-50/70 
                        transition duration-300`}
                    >
                      {item.title}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* 🎾 Tombol CTA - kanan */}
        <div>
          <Button className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-full shadow-lg transition duration-300 transform hover:scale-[1.03]">
            Bergabung Sekarang
          </Button>
        </div>
      </div>
    </header>
  );
}
