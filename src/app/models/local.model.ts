export interface Local {
  id: string;
  nome: string;
  tipo: 'abrigo' | 'tunel' | 'contaminado' | 'agua' | 'perigo';
  coordenadas?: string;
  nivelSeguranca: 1 | 2 | 3 | 4 | 5; // 1 = muito perigoso, 5 = seguro
  dataDescoberta: string;
  recursos?: string[];
  observacoes?: string;
}