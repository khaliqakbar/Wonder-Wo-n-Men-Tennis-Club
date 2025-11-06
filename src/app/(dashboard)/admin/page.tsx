import GaleriContainer from "@/components/dashboard/admin/home/gallery-container";
import NextEvent from "@/components/dashboard/admin/home/next-event";
import { getAllEvents } from "@/libs/apis";

export default async function page() {
  const res = await getAllEvents();
  return (
    <div className="px-5 space-y-8">
      <NextEvent data={res} />
      <GaleriContainer data={res} />
    </div>
  )
}
