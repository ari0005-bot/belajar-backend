const { z } = require("zod");

const changeSchema = z.object({
  oldPassword: z.string().min(1, "Password lama wajib diisi"),
  newPassword: z.string().min(6, "Password baru minimal 6 karakter"),
  confirmNewPassword: z.string().min(1, "Konfirmasi password baru wajib diisi"),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
  message: "Konfirmasi password baru tidak sama dengan password baru",
  path: ["confirmNewPassword"],
});

const tokenSchema = z.object({
  refreshToken: z.string().min(1, "Refresh token wajib diisi"),
});

module.exports = {
  changeSchema,
  tokenSchema,
};
