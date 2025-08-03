import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProdutoService } from '../produto.service';

@Component({
  selector: 'app-editar',
  templateUrl: './editar.component.html',
  standalone: false,
})
export class EditarComponent implements OnInit {
  form!: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private produtoService: ProdutoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produtoService.obterPorId(id).subscribe((produto) => {
      if (produto) {
        this.form = this.fb.group({
          id: [produto.id],
          nome: [produto.nome],
          preco: [produto.preco],
          descricao: [produto.descricao],
        });
      }
    });
  }

  salvar(): void {
    this.produtoService.editar(this.form.value).subscribe(() => {
      this.router.navigate(['/produtos']);
    });
  }
}
