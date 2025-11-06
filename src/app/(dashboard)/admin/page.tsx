import GaleriContainer from "@/components/dashboard/admin/home/gallery-container";
import NextEvent from "@/components/dashboard/admin/home/next-event";
import { getAllEvents } from "@/libs/apis";
import { getAccessTokenFromCookie } from "@/libs/utils";

export default async function page() {
  const token = getAccessTokenFromCookie()
  const res = await getAllEvents();
  return (
    <div className="px-5 space-y-8">
      <NextEvent token={token} data={res} />
      <GaleriContainer data={res} />
    </div>
  )
}
