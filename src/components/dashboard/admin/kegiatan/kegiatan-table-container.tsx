"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";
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
import { deleteEventAction } from "@/libs/action";
import type { TEvent } from "@/libs/types";
import { formatDate, getAccessTokenFromCookie } from "@/libs/utils";

interface kegiatanTableContainerProps {
  data: TEvent[];
}

export default function KegiatanTableContainer({
  data,
}: kegiatanTableContainerProps) {
  const token = getAccessTokenFromCookie()
  const pathname = usePathname();
  const handleDelete = async (id: string) => {
    await deleteEventAction(id, pathname, token);
  };
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-white shadow-sm">
      <Table className="w-full">
        <TableHeader className="bg-gray-50 border-b border-border">
          <TableRow>
            <TableHead className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Judul Kegiatan
            </TableHead>
            <TableHead className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Start Date
            </TableHead>
            <TableHead className="px-6 py-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              End Date
            </TableHead>
            <TableHead className="px-6 py-3 text-xs text-center font-medium uppercase tracking-wider text-muted-foreground">
              Aksi
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="divide-y divide-border">
          {data.map((activity: TEvent) => (
            <TableRow
              key={activity.id}
              className="hover:bg-gray-50 transition-colors"
            >
              <TableCell className="px-6 py-4 text-sm font-medium text-foreground">
                {activity.title}
              </TableCell>
              <TableCell className="px-6 py-4 text-sm text-muted-foreground">
                {formatDate(activity.startDate)}
              </TableCell>
              <TableCell className="px-6 py-4 text-sm text-muted-foreground">
                {formatDate(activity.endDate)}
              </TableCell>
              <TableCell className="px-6 py-4">
                <div className="flex gap-2 justify-center">
                  <Link href={`kegiatan/update/${activity.id}`}>
                    <Button
                      variant={"link"}
                      className="rounded p-1.5 text-green-600 hover:bg-green-50 transition-colors"
                      aria-label="Edit"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Button
                    variant={"link"}
                    onClick={() => handleDelete(activity.id)}
                    className="rounded p-1.5 text-red-600 hover:bg-red-50 transition-colors"
                    aria-label="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                  <Link href={`kegiatan/detail/${activity.id}`}>
                    <Button
                      variant={"link"}
                      className="rounded p-1.5 text-green-600 hover:bg-green-50 transition-colors"
                      aria-label="View"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
