import Header from "@/components/dashboard/admin/kegiatan/header";
import UpdateForm from "@/components/dashboard/admin/kegiatan/update/update-form";
import { getEventById } from "@/libs/apis";

interface PageProps {
  params: { id: string };
}

export default async function Page({ params }: PageProps) {
  const { id } = params;
  const data = await getEventById(id);

  return (
    <div>
      <div className="mx-auto max-w-4xl">
        {/* Page Heading */}
        <Header title={"Update Form"} description="Isi detail di bawah ini untuk menambahkan kegiatan baru ke dalam
        jadwal klub."/>

        {/* Form Container */}
        <div className="">
          <UpdateForm data={data} id={id} />
        </div>
      </div>
    </div>
  );
}
