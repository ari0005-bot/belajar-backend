const { z } = require("zod");

const loginSchema = z.object({
  email: z.string().email("Format email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

const registerSchema = z.object({
  nama: z.string().min(1, "Nama wajib diisi"),
  username: z.string().min(1, "Username wajib diisi"),
  email: z.string().email("Format email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
  "konfirmasi-password": z.string().min(1, "Konfirmasi password wajib diisi"),
}).refine((data) => data.password === data["konfirmasi-password"], {
  message: "Konfirmasi password tidak sama dengan password",
  path: ["konfirmasi-password"],
});

module.exports = {
  loginSchema,
  registerSchema,
};
