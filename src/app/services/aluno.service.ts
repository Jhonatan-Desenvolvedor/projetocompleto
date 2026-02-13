import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { Aluno } from '../model/aluno';

@Injectable({
  providedIn: 'root',
})
export class AlunoService {
  // A variável apiUrl é uma string que contém a URL base da API onde os dados dos alunos estão disponíveis. Neste caso, a URL é 'http://localhost:3000/alunos', indicando que a API está rodando localmente na porta 3000 e o endpoint para acessar os dados dos alunos é '/alunos'. Essa URL será usada como base para todas as requisições HTTP feitas pelos métodos do serviço AlunoService.
  private apiUrl = 'http://localhost:3000/alunos';

  constructor(private http: HttpClient) { }
 
  //getalunos: O método getAlunos retorna um Observable do tipo Aluno[], ou seja, uma lista de objetos do tipo Aluno. Ele faz uma requisição HTTP GET para a URL definida em apiUrl, que é o endpoint da API onde os dados dos alunos estão disponíveis. O resultado da requisição é tratado com o operador pipe, que permite encadear operadores de transformação e tratamento de erros. O operador catchError é usado para capturar qualquer erro que ocorra durante a requisição e delegar o tratamento para o método handleError, que retorna um Observable de erro com uma mensagem apropriada.
  getAlunos(): Observable<Aluno[]> {
    return this.http.get<Aluno[]>(this.apiUrl).pipe(catchError(this.handleError));
  }
  //O método getAluno recebe um id do tipo number e retorna um Observable do tipo Aluno. Ele faz uma requisição HTTP GET para a URL formada pela concatenação da apiUrl com o id do aluno, permitindo obter os detalhes de um aluno específico. O resultado da requisição é tratado com o operador pipe, que permite encadear operadores de transformação e tratamento de erros. O operador catchError é usado para capturar qualquer erro que ocorra durante a requisição e delegar o tratamento para o método handleError, que retorna um Observable de erro com uma mensagem apropriada.
  getAluno(id:number): Observable<Aluno> {
    return this.http.get<Aluno>(`${this.apiUrl}/${id}`).pipe(catchError(this.handleError));
  }

  //createAluno: O método createAluno recebe um objeto aluno do tipo Aluno e retorna um Observable do tipo Aluno. Ele faz uma requisição HTTP POST para a URL definida em apiUrl, enviando o objeto aluno como corpo da requisição. O resultado da requisição é tratado com o operador pipe, que permite encadear operadores de transformação e tratamento de erros. O operador catchError é usado para capturar qualquer erro que ocorra durante a requisição e delegar o tratamento para o método handleError, que retorna um Observable de erro com uma mensagem apropriada.
  createAluno(aluno: Aluno): Observable<Aluno> {
    return this.http.post<Aluno>(this.apiUrl, aluno).pipe(catchError(this.handleError));
  }

  //o updateAluno: O método updateAluno recebe um id do tipo number e um objeto aluno do tipo Aluno, e retorna um Observable do tipo Aluno. Ele faz uma requisição HTTP PUT para a URL formada pela concatenação da apiUrl com o id do aluno, enviando o objeto aluno como corpo da requisição. O resultado da requisição é tratado com o operador pipe, que permite encadear operadores de transformação e tratamento de erros. O operador catchError é usado para capturar qualquer erro que ocorra durante a requisição e delegar o tratamento para o método handleError, que retorna um Observable de erro com uma mensagem apropriada.
  updateAluno(id: number, aluno: Aluno): Observable<Aluno> {
    return this.http.put<Aluno>(`${this.apiUrl}/${id}`, aluno).pipe(catchError(this.handleError));
  }

  //o deleteAluno: O método deleteAluno recebe um id do tipo number e retorna um Observable do tipo void, indicando que não há um valor de retorno específico. Ele faz uma requisição HTTP DELETE para a URL formada pela concatenação da apiUrl com o id do aluno. O resultado da requisição é tratado com o operador pipe, que permite encadear operadores de transformação e tratamento de erros. O operador catchError é usado para capturar qualquer erro que ocorra durante a requisição e delegar o tratamento para o método handleError, que retorna um Observable de erro com uma mensagem apropriada.
  deleteAluno(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(catchError(this.handleError));
  }
 
  //O método handleError é um método privado que recebe um objeto error do tipo HttpErrorResponse e retorna um Observable de erro com uma mensagem apropriada. Ele verifica se o erro é do lado do cliente (error.error instanceof ErrorEvent) ou do lado do servidor, e constrói uma mensagem de erro adequada para cada caso. A mensagem de erro é então registrada no console usando console.error, e o método retorna um Observable de erro usando throwError, encapsulando a mensagem de erro em um objeto Error.
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Ocorreu um erro desconhecido!';
    if (error.error instanceof ErrorEvent) {
      // Erro do lado do cliente
      errorMessage = `Erro: ${error.error.message}`;
    } else {
      // Erro do lado do servidor
      errorMessage = `Código do erro: ${error.status}, Mensagem: ${error.message}`;
    }
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage))
  }
}
