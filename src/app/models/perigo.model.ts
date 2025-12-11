export interface Perigo {
  id: string;
  nome: string;
  tipo: 'maquina' | 'predador' | 'quimico' | 'instavel' | 'ruido';
  nivelAmeaca: 1 | 2 | 3 | 4 | 5; // 1 = baixo, 5 = extremo
  localizacao: string;
  comportamento: string;
  estrategiaFuga: string;
  dataRegistro: string;
  ativo: boolean;
}