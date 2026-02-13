import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Aluno } from '../../model/aluno';
import { AlunoService } from '../../services/aluno.service';

@Component({
  selector: 'app-aluno-list',
  imports: [CommonModule, RouterModule],
  standalone: true,
  templateUrl: './aluno-list.html',
  styleUrl: './aluno-list.css',
})
export class AlunoList implements OnInit{
  alunos: Aluno[] = [];
  carregando = false;

  constructor(private alunoService: AlunoService) {}

  ngOnInit() {
    this.carregarAlunos();
  }

  carregarAlunos() {
    this.carregando = true;
    this.alunoService.getAlunos().subscribe({
      next: (alunos) => {
        this.alunos = alunos;
        setTimeout(() => {
          this.carregando = false;
        }, 2000);
      },
      error: (erro) => {
        alert('Erro ao carregar alunos');
        this.carregando = false;
      }
    });
  }

  excluirAluno(id: number) {
    if (confirm('Excluir este aluno?')) {
      this.alunoService.deleteAluno(id).subscribe({
        next: () => {
          this.alunos = this.alunos.filter(a => a.id !== id);
        },
        error: (erro) => {
          alert('Erro ao excluir aluno');
        }
      });
    }
  }
}