import GalleryContainer from "@/components/dashboard/admin/kegiatan/detail/gallery-container";
import TextDescription from "@/components/dashboard/admin/kegiatan/detail/text-description";
import TimeDescription from "@/components/dashboard/admin/kegiatan/detail/time-description";
import { getEventById } from "@/libs/apis";

interface PageProps {
  params: { id: string };
}

export default async function Page({ params }: PageProps) {
  const { id } = params;
  const data = await getEventById(id);

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#333333] dark:text-gray-200">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <main className="flex-1 px-4 sm:px-6 md:px-10 lg:px-20 xl:px-40 py-8">
            <div className="layout-content-container mx-auto flex max-w-4xl flex-col flex-1">
              {/* Page Heading */}
              <div className="flex flex-wrap justify-between gap-3 pb-6">
                <h1 className="text-[#333333] dark:text-white text-4xl lg:text-5xl font-bold leading-tight tracking-tighter min-w-72">
                  {data.title}
                </h1>
              </div>

              <TimeDescription data={data} />

              <TextDescription description={data.description} />

              <GalleryContainer data={data.galleries}/>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
