import { describe, expect, it } from "vitest";
import { pedidoProjetoSchema } from "./projetoSchema";

describe("pedidoProjetoSchema", () => {
  it("aceita um pedido válido com dados fictícios", () => {
    const resultado = pedidoProjetoSchema.safeParse({
      nome: "Ana Souza",
      email: "ana@empresa-exemplo.com.br",
      empresa: "Exemplo Serviços",
      tipoSolucao: "sistema-web",
      objetivo: "Centralizar financeiro, vendas e equipe em uma única plataforma web.",
    });

    expect(resultado.success).toBe(true);
  });

  it("rejeita e-mail inválido e objetivo curto", () => {
    const resultado = pedidoProjetoSchema.safeParse({
      nome: "Ana",
      email: "email-invalido",
      empresa: "Exemplo",
      tipoSolucao: "site-personalizado",
      objetivo: "Site novo",
    });

    expect(resultado.success).toBe(false);
  });
});
