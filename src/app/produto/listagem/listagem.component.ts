import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Produto } from '../produto.model';
import { ProdutoService } from '../produto.service';

@Component({
  selector: 'app-listagem',
  templateUrl: './listagem.component.html',
  standalone: false,
})
export class ListagemComponent implements OnInit {
  produtos: Produto[] = [];

  constructor(private produtoService: ProdutoService, private router: Router) {}

  ngOnInit(): void {
    this.produtoService.listar().subscribe((produtos) => {
      this.produtos = produtos;
    });
  }

  excluir(id: number): void {
    this.produtoService.remover(id).subscribe(() => this.ngOnInit());
  }

  public novoProduto() {
    this.router.navigate(['produtos/novo']);
  }

  public verProduto(id: number) {
    this.router.navigate(['produtos/detalhe', id]);
  }

  public editarProduto(id: number) {
    this.router.navigate(['produtos/editar', id]);
  }
}
