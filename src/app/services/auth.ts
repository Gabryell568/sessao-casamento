import { Injectable } from '@angular/core';
import { Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Endereço padrão onde o Spring do seu amigo vai rodar
  private readonly URL_SPRING = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) {}

  // Envia os dados do formulário de login para o Spring
  fazerLogin(dadosDoFormulario: any): Observable<any> {
    return this.http.post(`${this.URL_SPRING}/login`, dadosDoFormulario);
  }

  // Envia os dados do formulário de cadastro para o Spring
  cadastrarCasal(dadosDoFormulario: any): Observable<any> {
    return this.http.post(`${this.URL_SPRING}/register`, dadosDoFormulario);
  }
}
