import { z } from 'zod';

export const transactionSchema = z.object({
  type: z.enum(['expense', 'income']),
  amount: z
    .number({ message: 'El monto es requerido' })
    .positive('El monto debe ser mayor a 0'),
  categoryId: z.string().min(1, 'Selecciona una categoría'),
  title: z
    .string()
    .min(1, 'El título es requerido')
    .max(80, 'El título no puede exceder 80 caracteres'),
  note: z.string().max(300, 'La nota no puede exceder 300 caracteres').optional(),
  transactionDate: z.string().min(1, 'Selecciona una fecha'),
});

export type TransactionFormValues = z.infer<typeof transactionSchema>;
