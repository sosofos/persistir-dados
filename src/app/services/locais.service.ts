import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { Local } from '../models/local.model';

@Injectable({
  providedIn: 'root'
})
export class LocaisService {
  private readonly STORAGE_KEY = 'diario_locais';

  constructor(private storageService: StorageService) {}

  async listarLocais(): Promise<Local[]> {
    const locais = await this.storageService.get(this.STORAGE_KEY);
    return locais || [];
  }

  async adicionarLocal(local: Local): Promise<void> {
    const locais = await this.listarLocais();
    local.id = this.gerarId();
    local.dataDescoberta = new Date().toISOString();
    locais.push(local);
    await this.storageService.set(this.STORAGE_KEY, locais);
  }

  async atualizarLocal(localAtualizado: Local): Promise<void> {
    const locais = await this.listarLocais();
    const index = locais.findIndex(l => l.id === localAtualizado.id);
    if (index !== -1) {
      locais[index] = localAtualizado;
      await this.storageService.set(this.STORAGE_KEY, locais);
    }
  }

  async excluirLocal(id: string): Promise<void> {
    let locais = await this.listarLocais();
    locais = locais.filter(l => l.id !== id);
    await this.storageService.set(this.STORAGE_KEY, locais);
  }

  async buscarPorId(id: string): Promise<Local | undefined> {
    const locais = await this.listarLocais();
    return locais.find(l => l.id === id);
  }

  async buscarPorSeguranca(nivel: number): Promise<Local[]> {
    const locais = await this.listarLocais();
    return locais.filter(l => l.nivelSeguranca >= nivel);
  }

  private gerarId(): string {
    return `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}