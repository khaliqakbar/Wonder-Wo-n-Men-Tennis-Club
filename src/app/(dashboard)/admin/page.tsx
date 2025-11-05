import GaleriContainer from "@/components/dashboard/admin/home/galeri-container";
import NextEvent from "@/components/dashboard/admin/home/next-event";

export default function page() {
  return (
    <div className="px-5 space-y-8">
      <NextEvent />
      <GaleriContainer />
    </div>
  )
}
