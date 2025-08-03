import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { RouterLink } from '@angular/router';
import { CriarComponent } from './criar/criar.component';
import { DetalheComponent } from './detalhe/detalhe.component';
import { EditarComponent } from './editar/editar.component';
import { ListagemComponent } from './listagem/listagem.component';
import { ProdutoRoutingModule } from './produto-routing-module';

@NgModule({
  declarations: [
    ListagemComponent,
    DetalheComponent,
    EditarComponent,
    CriarComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ProdutoRoutingModule,
    RouterLink,
  ],
})
export class ProdutoModule {}
