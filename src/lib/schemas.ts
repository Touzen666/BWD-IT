import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Imię i nazwisko: minimum 2 znaki"),
  email: z.string().email("Podaj poprawny adres e-mail"),
  phone: z.string().min(9, "Numer telefonu: minimum 9 znaków"),
  message: z.string().min(10, "Wiadomość: minimum 10 znaków"),
});

export type ContactInput = z.infer<typeof contactSchema>;
