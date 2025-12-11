import { Component, OnInit } from '@angular/core';
import { AlertController, ToastController } from '@ionic/angular';
import { RecursosService } from '../../services/recursos.service';
import { Recurso } from '../../models/recurso.model';

@Component({
  selector: 'app-recursos',
  templateUrl: './recursos.page.html',
  styleUrls: ['./recursos.page.scss'],
})
export class RecursosPage implements OnInit {
  recursos: Recurso[] = [];
  filtroTipo: string = 'todos';

  constructor(
    private recursosService: RecursosService,
    private alertController: AlertController,
    private toastController: ToastController
  ) {}

  async ngOnInit() {
    await this.carregarRecursos();
  }

  async ionViewWillEnter() {
    await this.carregarRecursos();
  }

  async carregarRecursos() {
    if (this.filtroTipo === 'todos') {
      this.recursos = await this.recursosService.listarRecursos();
    } else {
      this.recursos = await this.recursosService.buscarPorTipo(this.filtroTipo);
    }
  }

  async filtrar(event: any) {
    this.filtroTipo = event.detail.value;
    await this.carregarRecursos();
  }

  async adicionarRecurso() {
    const alert = await this.alertController.create({
      header: 'Novo Recurso Encontrado',
      inputs: [
        {
          name: 'nome',
          type: 'text',
          placeholder: 'Nome do recurso'
        },
        {
          name: 'tipo',
          type: 'text',
          placeholder: 'Tipo (metalico, quimico, tecido, mecanismo, comida)'
        },
        {
          name: 'quantidade',
          type: 'number',
          placeholder: 'Quantidade',
          min: 1
        },
        {
          name: 'localizacao',
          type: 'text',
          placeholder: 'Localização'
        },
        {
          name: 'utilidade',
          type: 'textarea',
          placeholder: 'Para que serve?'
        },
        {
          name: 'observacoes',
          type: 'textarea',
          placeholder: 'Observações (opcional)'
        }
      ],
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Catalogar',
          handler: async (data) => {
            if (data.nome && data.tipo && data.quantidade && data.localizacao && data.utilidade) {
              const novoRecurso: Recurso = {
                id: '',
                nome: data.nome,
                tipo: data.tipo,
                quantidade: parseInt(data.quantidade),
                localizacao: data.localizacao,
                utilidade: data.utilidade,
                observacoes: data.observacoes,
                dataEncontro: ''
              };
              
              await this.recursosService.adicionarRecurso(novoRecurso);
              await this.carregarRecursos();
              await this.mostrarToast('Recurso catalogado com sucesso!', 'success');
            } else {
              await this.mostrarToast('Preencha todos os campos obrigatórios', 'warning');
              return false;
            }
          }
        }
      ]
    });

    await alert.present();
  }

  async editarRecurso(recurso: Recurso) {
    const alert = await this.alertController.create({
      header: 'Editar Recurso',
      inputs: [
        {
          name: 'nome',
          type: 'text',
          value: recurso.nome,
          placeholder: 'Nome do recurso'
        },
        {
          name: 'quantidade',
          type: 'number',
          value: recurso.quantidade,
          placeholder: 'Quantidade'
        },
        {
          name: 'localizacao',
          type: 'text',
          value: recurso.localizacao,
          placeholder: 'Localização'
        },
        {
          name: 'utilidade',
          type: 'textarea',
          value: recurso.utilidade,
          placeholder: 'Para que serve?'
        },
        {
          name: 'observacoes',
          type: 'textarea',
          value: recurso.observacoes || '',
          placeholder: 'Observações'
        }
      ],
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Salvar',
          handler: async (data) => {
            const recursoAtualizado: Recurso = {
              ...recurso,
              nome: data.nome,
              quantidade: parseInt(data.quantidade),
              localizacao: data.localizacao,
              utilidade: data.utilidade,
              observacoes: data.observacoes
            };
            
            await this.recursosService.atualizarRecurso(recursoAtualizado);
            await this.carregarRecursos();
            await this.mostrarToast('Recurso atualizado!', 'success');
          }
        }
      ]
    });

    await alert.present();
  }

  async excluirRecurso(recurso: Recurso) {
    const alert = await this.alertController.create({
      header: 'Confirmar Exclusão',
      message: `Tem certeza que deseja remover "${recurso.nome}" do diário?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: async () => {
            await this.recursosService.excluirRecurso(recurso.id);
            await this.carregarRecursos();
            await this.mostrarToast('Recurso removido do diário', 'danger');
          }
        }
      ]
    });

    await alert.present();
  }

  async mostrarToast(mensagem: string, cor: string) {
    const toast = await this.toastController.create({
      message: mensagem,
      duration: 2000,
      position: 'bottom',
      color: cor
    });
    await toast.present();
  }

  getIconePorTipo(tipo: string): string {
    const icones: any = {
      'metalico': 'construct-outline',
      'quimico': 'flask-outline',
      'tecido': 'shirt-outline',
      'mecanismo': 'cog-outline',
      'comida': 'fast-food-outline'
    };
    return icones[tipo] || 'cube-outline';
  }

  getCorPorTipo(tipo: string): string {
    const cores: any = {
      'metalico': 'medium',
      'quimico': 'tertiary',
      'tecido': 'secondary',
      'mecanismo': 'warning',
      'comida': 'success'
    };
    return cores[tipo] || 'primary';
  }
}