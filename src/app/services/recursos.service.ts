    import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { Recurso } from '../models/recurso.model';

@Injectable({
  providedIn: 'root'
})
export class RecursosService {
  private readonly STORAGE_KEY = 'diario_recursos';

  constructor(private storageService: StorageService) {}

  async listarRecursos(): Promise<Recurso[]> {
    const recursos = await this.storageService.get(this.STORAGE_KEY);
    return recursos || [];
  }

  async adicionarRecurso(recurso: Recurso): Promise<void> {
    const recursos = await this.listarRecursos();
    recurso.id = this.gerarId();
    recurso.dataEncontro = new Date().toISOString();
    recursos.push(recurso);
    await this.storageService.set(this.STORAGE_KEY, recursos);
  }

  async atualizarRecurso(recursoAtualizado: Recurso): Promise<void> {
    const recursos = await this.listarRecursos();
    const index = recursos.findIndex(r => r.id === recursoAtualizado.id);
    if (index !== -1) {
      recursos[index] = recursoAtualizado;
      await this.storageService.set(this.STORAGE_KEY, recursos);
    }
  }

  async excluirRecurso(id: string): Promise<void> {
    let recursos = await this.listarRecursos();
    recursos = recursos.filter(r => r.id !== id);
    await this.storageService.set(this.STORAGE_KEY, recursos);
  }

  async buscarPorId(id: string): Promise<Recurso | undefined> {
    const recursos = await this.listarRecursos();
    return recursos.find(r => r.id === id);
  }

  async buscarPorTipo(tipo: string): Promise<Recurso[]> {
    const recursos = await this.listarRecursos();
    return recursos.filter(r => r.tipo === tipo);
  }

  private gerarId(): string {
    return `recurso_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}