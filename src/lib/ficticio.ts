/**
 * Marca um valor como FICTÍCIO (placeholder).
 * - Em desenvolvimento: o valor é exibido normalmente e pode ser destacado com `isFicticio`.
 * - No build de produção (`npm run build:prod`): a integração placeholder-guard
 *   falha enquanto existir qualquer chamada `ficticio(` em src/content/.
 * Para publicar um dado real, basta remover o `ficticio( … )` em volta dele.
 */
const registro = new Set<string>();

export function ficticio<T>(valor: T): T {
  if (typeof valor === 'string') registro.add(valor);
  return valor;
}

export function isFicticio(valor: unknown): boolean {
  return import.meta.env.DEV && typeof valor === 'string' && registro.has(valor);
}
