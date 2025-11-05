import CreateForm from "@/components/dashboard/admin/kegiatan/create/create-form";
import Header from "@/components/dashboard/admin/kegiatan/header";

const MaterialSymbol = ({
  iconName,
  fill = false,
  className = "",
}: {
  iconName: string;
  fill?: boolean;
  className?: string;
}) => (
  <span
    className={`material-symbols-outlined ${className}`}
    style={{
      fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' 400, 'GRAD' 0, 'opsz' 24`,
    }}
  >
    {iconName}
  </span>
);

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
