export interface Recurso {
  id: string;
  nome: string;
  tipo: 'metalico' | 'quimico' | 'tecido' | 'mecanismo' | 'comida';
  quantidade: number;
  localizacao: string;
  dataEncontro: string;
  observacoes?: string;
  utilidade: string;
}