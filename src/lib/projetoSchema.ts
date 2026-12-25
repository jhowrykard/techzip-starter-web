import { z } from "zod";

export const pedidoProjetoSchema = z.object({
  nome: z.string().trim().min(3, "Informe o nome completo."),
  email: z.string().trim().email("Informe um e-mail válido."),
  empresa: z.string().trim().min(2, "Informe o nome da empresa."),
  tipoSolucao: z.enum([
    "sistema-web",
    "plataforma-saas",
    "aplicativo",
    "site-personalizado",
  ]),
  objetivo: z
    .string()
    .trim()
    .min(20, "Descreva o objetivo do projeto com pelo menos 20 caracteres."),
});

export type PedidoProjeto = z.infer<typeof pedidoProjetoSchema>;
