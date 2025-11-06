"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { TEvent } from "@/libs/types";
import EventActionContainer from "./event-action-container";

interface NextEventProps {
  token: string;
  data: TEvent[];
}

export default function NextEvent({ token, data }: NextEventProps) {
  const pathname = usePathname();

  const allEvents: TEvent[] = data;
  const now = new Date();
  const upcomingEvents = allEvents.filter(
    (event) => new Date(event.startDate) > now,
  );

  upcomingEvents.sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
  );

  return (
    <section className="w-full flex flex-col gap-5">
      <div className="flex justify-between items-center">
        <h2 className="font-semibold text-2xl">Kegiatan Mendatang</h2>
        <Link href={'admin/kegiatan/create'}>
          <Button>Tambah Kegiatan</Button>
        </Link>
      </div>
      <Table className="w-full">
        <TableHeader>
          <TableRow>
            <TableHead className="text-center">Nama Kegiatan</TableHead>
            <TableHead className="text-center">Tanggal</TableHead>
            <TableHead className="text-center">Lokasi</TableHead>
            <TableHead className="text-center">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {upcomingEvents.length > 0 ? (
            upcomingEvents.map((event) => (
              <TableRow key={event.id}>
                <TableCell className="text-center">{event.title}</TableCell>
                <TableCell className="text-center">
                  {new Date(event.startDate).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </TableCell>
                <TableCell className="text-center">{event.location}</TableCell>
                <TableCell className="text-center">
                  <EventActionContainer
                    token={token}
                    id={event.id}
                    pathname={pathname}
                  />
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={4} className="text-center py-4">
                Tidak ada kegiatan mendatang
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </section>
  );
}
