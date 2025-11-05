"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

// ✅ Schema untuk validasi (bisa kamu ubah sesuai kebutuhan)
const formSchema = z.object({
  title: z.string().min(3, "Judul harus diisi"),
  description: z.string().min(10, "Deskripsi minimal 10 karakter"),
  location: z.string().min(3, "Lokasi harus diisi"),
  startDate: z.string(),
  endDate: z.string(),
  image: z.any().optional(),
})

export default function CreateForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      location: "",
      startDate: "",
      endDate: "",
    },
  })

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log(values)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Judul Kegiatan */}
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Judul Kegiatan</FormLabel>
              <FormControl>
                <Input
                  placeholder="Contoh: Latihan Rutin Mingguan"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Deskripsi */}
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Deskripsi Kegiatan</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Jelaskan detail kegiatan, seperti agenda, persyaratan, dll."
                  className="min-h-32"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Lokasi */}
        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Lokasi Kegiatan</FormLabel>
              <FormControl>
                <Input placeholder="Contoh: Lapangan Tenis Utama" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Jadwal Mulai & Selesai */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="startDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Jadwal Mulai</FormLabel>
                <FormControl>
                  <Input type="datetime-local" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="endDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Jadwal Selesai</FormLabel>
                <FormControl>
                  <Input type="datetime-local" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Upload Gambar */}
        <FormField
          control={form.control}
          name="image"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Gambar Kegiatan</FormLabel>
              <FormControl>
                <div className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed rounded-lg">
                  <p className="text-sm text-center text-muted-foreground">
                    <span className="font-semibold">Seret & lepas gambar di sini</span>, atau
                  </p>
                  <label
                    htmlFor="file-upload"
                    className="cursor-pointer mt-2 px-4 py-2 text-sm font-medium bg-muted rounded-lg hover:bg-muted/70 transition-colors"
                  >
                    Pilih File
                  </label>
                  <input
                    id="file-upload"
                    type="file"
                    className="sr-only"
                    onChange={(e) => field.onChange(e.target.files?.[0])}
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    PNG, JPG, GIF hingga 10MB
                  </p>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Tombol Aksi */}
        <div className="flex justify-end gap-4 pt-4 border-t">
          <Button type="button" variant="outline">
            Batal
          </Button>
          <Button type="submit" className="bg-[#86C83C] hover:bg-[#76b335]">
            Simpan
          </Button>
        </div>
      </form>
    </Form>
  )
}
