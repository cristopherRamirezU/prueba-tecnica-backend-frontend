import * as fs from 'fs';
import pdf from 'pdf-parse';

export async function extractPdfData(path: string): Promise<string> {
  const buffer = fs.readFileSync(path);
  const data = await pdf(buffer);
  return data.text;
}
