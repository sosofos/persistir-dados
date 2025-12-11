import { Component, OnInit } from '@angular/core';
import { RecursosService } from '../../services/recursos.service';
import { LocaisService } from '../../services/locais.service';
import { PerigosService } from '../../services/perigos.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  totalRecursos = 0;
  totalLocais = 0;
  perigosAtivos = 0;
  locaisseguros = 0;

  constructor(
    private recursosService: RecursosService,
    private locaisService: LocaisService,
    private perigosService: PerigosService
  ) {}

  async ngOnInit() {
    await this.carregarEstatisticas();
  }

  async ionViewWillEnter() {
    await this.carregarEstatisticas();
  }

  async carregarEstatisticas() {
    const recursos = await this.recursosService.listarRecursos();
    const locais = await this.locaisService.listarLocais();
    const perigos = await this.perigosService.listarPerigosAtivos();
    const seguros = await this.locaisService.buscarPorSeguranca(4);

    this.totalRecursos = recursos.length;
    this.totalLocais = locais.length;
    this.perigosAtivos = perigos.length;
    this.locaisseguros  = seguros.length;
  }
}