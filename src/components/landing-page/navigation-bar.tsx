import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { Button } from "../ui/button"

const navlink = [
  {
    title: "Beranda",
    link: '/'
  },
  {
    title: "Tentang Kami",
    link: '/tentang-kami'
  },
  {
    title: "Kegiatan",
    link: '/kegiatan'
  },
  {
    title: "Galeri",
    link: '/galeri'
  },
  {
    title: "Kontak",
    link: '/kontak'
  },
]

export default function Navbar() {
  return (
    <header className="flex justify-between items-center p-5">
      <div>
        <h1 className="font-semibold text-2xl">Wonder Wo 'n Men</h1>
      </div>
      <NavigationMenu>
        <NavigationMenuList>
          {navlink.map((item) => (
            <NavigationMenuItem key={item.title}>
              <NavigationMenuLink href={item.link}>{item.title}</NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
      <Button>
        Bergabung Sekarang
      </Button>
    </header>
  )
}