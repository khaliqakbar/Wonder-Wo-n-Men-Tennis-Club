"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Dropzone,
  DropzoneContent,
  DropzoneEmptyState,
} from "@/components/ui/shadcn-io/dropzone";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/context/auth-context";
import { updateEvent } from "@/libs/apis";
import { type TCreateEvent, ZcreateEvent } from "@/libs/schema";
import type { TEvent } from "@/libs/types";
import { getAccessTokenFromCookie } from "@/libs/utils";
import ImagePreview from "../create/image-preview";

interface updateFormProps {
  data: TEvent;
  id: string
}

export default function UpdateForm({ id, data }: updateFormProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [filePreviews, setFilePreviews] = useState<string[]>([]);
  const { user } = useAuth();
  console.log(user)
  const token = getAccessTokenFromCookie();

  const form = useForm<TCreateEvent>({
    resolver: zodResolver(ZcreateEvent),
    defaultValues: {
      title: data.title,
      description: data.description,
      location: data.location,
      startDate: data.startDate,
      endDate: data.endDate,
    },
  });

  // === Handlers ===
  const handleDrop = (acceptedFiles: File[]) => {
    const newFiles = [...files, ...acceptedFiles];
    setFiles(newFiles);
    setFilePreviews(newFiles.map((file) => URL.createObjectURL(file)));

    // Sinkron ke react-hook-form
    form.setValue("image", newFiles);
  };

  // Hapus file
  const handleRemoveImage = (index: number) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    setFiles(updatedFiles);
    setFilePreviews(updatedFiles.map((file) => URL.createObjectURL(file)));

    // Sinkron ke react-hook-form
    form.setValue("image", updatedFiles);
  };

  const onSubmit = async (values: TCreateEvent) => {
    if (!user?.id) {
      return toast.error("User tidak ditemukan!");
    }

    const formData = new FormData();
    formData.append("title", values.title);
    formData.append("description", values.description);
    formData.append("location", values.location);
    formData.append("startDate", values.startDate);
    formData.append("endDate", values.endDate);
    formData.append("createdBy", user?.id);

    // Tambahkan file dari Dropzone
    files.forEach((file) => {
      formData.append("image", file); // ✅ tidak ada return
    });

    try {
      const data = await updateEvent(id, formData, token);

      if (data.ok) {
        toast.success("Event berhasil dibuat!");
        console.log("Event:", data.event);
        console.log("Gallery:", data.gallery);
        // reset form atau redirect jika perlu
        form.reset();
        setFiles([]);
        setFilePreviews([]);
      } else {
        toast.error(data.message || "Gagal membuat event");
        console.error("Error:", data);
      }
    } catch (error) {
      toast.error("Terjadi kesalahan saat submit");
      console.error(error);
    }
  };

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

        {/* Jadwal */}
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
                <div>
                  <Dropzone
                    maxFiles={5}
                    accept={{ "image/*": [".png", ".jpg", ".jpeg"] }}
                    onDrop={(files) => {
                      handleDrop(files);
                      field.onChange(files); // update react-hook-form
                    }}
                  >
                    <DropzoneEmptyState />
                    <DropzoneContent />
                  </Dropzone>
                  {filePreviews.length > 0 && (
                    <ImagePreview
                      filePreviews={filePreviews}
                      onRemove={(index: any) => {
                        handleRemoveImage(index);
                        // update form value juga
                        const newFiles = files.filter((_, i) => i !== index);
                        field.onChange(newFiles);
                      }}
                    />
                  )}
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
  );
}
