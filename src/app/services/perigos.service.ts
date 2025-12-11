import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { Perigo } from '../models/perigo.model';

@Injectable({
  providedIn: 'root'
})
export class PerigosService {
  private readonly STORAGE_KEY = 'diario_perigos';

  constructor(private storageService: StorageService) {}

  async listarPerigos(): Promise<Perigo[]> {
    const perigos = await this.storageService.get(this.STORAGE_KEY);
    return perigos || [];
  }

  async adicionarPerigo(perigo: Perigo): Promise<void> {
    const perigos = await this.listarPerigos();
    perigo.id = this.gerarId();
    perigo.dataRegistro = new Date().toISOString();
    perigo.ativo = true;
    perigos.push(perigo);
    await this.storageService.set(this.STORAGE_KEY, perigos);
  }

  async atualizarPerigo(perigoAtualizado: Perigo): Promise<void> {
    const perigos = await this.listarPerigos();
    const index = perigos.findIndex(p => p.id === perigoAtualizado.id);
    if (index !== -1) {
      perigos[index] = perigoAtualizado;
      await this.storageService.set(this.STORAGE_KEY, perigos);
    }
  }

  async excluirPerigo(id: string): Promise<void> {
    let perigos = await this.listarPerigos();
    perigos = perigos.filter(p => p.id !== id);
    await this.storageService.set(this.STORAGE_KEY, perigos);
  }

  async desativarPerigo(id: string): Promise<void> {
    const perigos = await this.listarPerigos();
    const perigo = perigos.find(p => p.id === id);
    if (perigo) {
      perigo.ativo = false;
      await this.storageService.set(this.STORAGE_KEY, perigos);
    }
  }

  async buscarPorId(id: string): Promise<Perigo | undefined> {
    const perigos = await this.listarPerigos();
    return perigos.find(p => p.id === id);
  }

  async listarPerigosAtivos(): Promise<Perigo[]> {
    const perigos = await this.listarPerigos();
    return perigos.filter(p => p.ativo);
  }

  async buscarPorAmeaca(nivelMinimo: number): Promise<Perigo[]> {
    const perigos = await this.listarPerigos();
    return perigos.filter(p => p.nivelAmeaca >= nivelMinimo && p.ativo);
  }

  private gerarId(): string {
    return `perigo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}