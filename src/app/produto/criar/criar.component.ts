import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ProdutoService } from '../produto.service';

@Component({
  selector: 'app-criar',
  templateUrl: './criar.component.html',
  standalone: false,
})
export class CriarComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private produtoService: ProdutoService,
    private router: Router
  ) {
    this.form = this.fb.group({
      nome: [''],
      preco: [0],
      descricao: [''],
    });
  }

  salvar(): void {
    this.produtoService.criar(this.form.value).subscribe(
      () => this.router.navigate(['/produtos']),

      (err) => console.error('Erro ao criar produto', err)
    );
  }
}
