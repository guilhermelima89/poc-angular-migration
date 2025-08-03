import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Produto } from './produto.model';

@Injectable({ providedIn: 'root' })
export class ProdutoService {
  private produtos: Produto[] = [
    { id: 1, nome: 'Notebook', preco: 3000, descricao: 'Notebook rápido' },
    { id: 2, nome: 'Mouse', preco: 150, descricao: 'Mouse sem fio' },
  ];

  listar(): Observable<Produto[]> {
    return of(this.produtos);
  }

  obterPorId(id: number): Observable<Produto | undefined> {
    return of(this.produtos.find((p) => p.id === id));
  }

  criar(produto: Produto): Observable<void> {
    produto.id = this.produtos.length + 1;
    this.produtos.push(produto);
    return of();
  }

  editar(produto: Produto): Observable<void> {
    const index = this.produtos.findIndex((p) => p.id === produto.id);
    if (index > -1) this.produtos[index] = produto;
    return of();
  }

  remover(id: number): Observable<void> {
    this.produtos = this.produtos.filter((p) => p.id !== id);
    return of();
  }
}
