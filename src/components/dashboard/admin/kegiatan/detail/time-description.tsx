import type { TEvent } from "@/libs/types";
import { formatDate } from "@/libs/utils";

interface TimeDescriptionProps {
  data: TEvent;
}

export default function TimeDescription({ data }: TimeDescriptionProps) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 border-t border-solid border-gray-200 dark:border-gray-700">
      <div className="flex flex-col gap-1 py-5 pr-4 border-b sm:border-b-0 border-solid border-gray-200 dark:border-gray-700">
        <p className="text-gray-600 dark:text-gray-400 text-sm font-bold leading-normal">
          Jadwal Mulai
        </p>
        <p className="text-[#333333] dark:text-gray-200 text-base font-normal leading-normal">
          {formatDate(data.startDate)}
        </p>
      </div>

      <div className="flex flex-col gap-1 py-5 pl-0 sm:pl-4 border-b sm:border-b-0 sm:border-l border-solid border-gray-200 dark:border-gray-700">
        <p className="text-gray-600 dark:text-gray-400 text-sm font-bold leading-normal">
          Jadwal Selesai
        </p>
        <p className="text-[#333333] dark:text-gray-200 text-base font-normal leading-normal">
          {formatDate(data.endDate)}
        </p>
      </div>

      <div className="flex flex-col gap-1 border-t border-solid border-gray-200 dark:border-gray-700 py-5 pr-4 col-span-1 sm:col-span-2">
        <p className="text-gray-600 dark:text-gray-400 text-sm font-bold leading-normal">
          Lokasi Kegiatan
        </p>
        <p className="text-[#333333] dark:text-gray-200 text-base font-normal leading-normal">
          {data.location}
        </p>
      </div>
    </section>
  );
}
