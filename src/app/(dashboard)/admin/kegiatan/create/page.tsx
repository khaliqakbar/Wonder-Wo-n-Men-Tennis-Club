import CreateForm from "@/components/dashboard/admin/kegiatan/create/create-form";
import Header from "@/components/dashboard/admin/kegiatan/header";

export default function page() {
  return (
    <div>
      <div className="mx-auto max-w-4xl">
        {/* Page Heading */}
        <Header />

        {/* Form Container */}
        <div className="">
          <CreateForm />
        </div>
      </div>
    </div>
  );
}
