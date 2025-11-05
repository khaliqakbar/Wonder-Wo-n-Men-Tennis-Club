import z from "zod";

export const userLoginSchema = z.object({
  email: z.string().min(2, {
    message: "Email",
  }),
  password: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }),
});

export type TUserLoginSchema = z.infer<typeof userLoginSchema>;

export const ZcreateEvent = z.object({
  title: z.string().min(3, "Judul harus diisi"),
  description: z.string().min(10, "Deskripsi minimal 10 karakter"),
  location: z.string().min(3, "Lokasi harus diisi"),
  startDate: z.string(),
  endDate: z.string(),
  image: z.any().optional(),
});

export type TCreateEvent = z.infer<typeof ZcreateEvent>