export function normalizeLine(line: string, index: number) {
  const regex =
    /^(INV-\d{4}-\d{3})(\d{2}-\d{2}-\d{4})(Ventas|Gastos|Inventario|Servicios)\$(\d+(?:\.\d+)?)(activo|pendiente|cancelado|completado)(.+)$/i;

  const match = line.match(regex);

  if (!match) {
    throw new Error(`No se pudo parsear la línea: ${line}`);
  }

  const [, sourceId, dateRaw, category, amountRaw, status, description] = match;

  // Fecha: DD-MM-YYYY → YYYY-MM-DD
  const [dd, mm, yyyy] = dateRaw.split('-');
  const date = `${yyyy}-${mm}-${dd}`;

  // Monto: "1.666" → 1666
  const amount = Number(amountRaw.replace(/\./g, ''));

  return {
    sourceId,
    date,
    category,
    amount,
    status: status.toLowerCase(),
    description: description.trim(),
  };
}
