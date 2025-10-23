import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function page() {
  return (
    <div className="p-5 space-y-8">
      <section>
        <h1 className="font-bold text-3xl">Dashboard Admin</h1>
      </section>
      <section className="w-full flex flex-col gap-5">
        <div className="flex justify-between items-center">
          <h2 className="font-semibold text-2xl">Kegiatan Mendatang</h2>
          <Button>
            Tambah Kegiatan
          </Button>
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
            <TableRow>
              <TableCell className="text-center">Turnamen Tennis Musim Panas</TableCell>
              <TableCell className="text-center">20 Juli 2024</TableCell>
              <TableCell className="text-center">lapangan Tenis Pusat</TableCell>
              <TableCell className="text-center">
                <Button variant={"link"}>Edit</Button>
                <Button variant={"link"}>Hapus</Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </section>
      <section>
        <div className="flex justify-between items-center">
          <h2 className="font-semibold text-2xl">Galeri Foto</h2>
          <Button>
            Unggah Foto
          </Button>
        </div>
      </section>
    </div>
  )
}
