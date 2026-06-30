import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { inject } from '@angular/core';
import { Auth, signInWithPopup, GoogleAuthProvider, getAdditionalUserInfo } from '@angular/fire/auth';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';



@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  registerForm: FormGroup;
  currentStep: number = 1; // Controla o passo atual: 1, 2 ou 3

    constructor(
    private fb: FormBuilder,
    private auth: Auth,
    private router: Router,
    private http: HttpClient
  ) {
    this.registerForm = this.fb.group({
      nomeCasal: ['', Validators.required],
      nomeParceiro: ['', Validators.required],
      dataCasamento: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]]
    });
  }


  // Captura a data local de hoje e formata exatamente como DD-MM-AAAA
minData: string = (() => {
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, '0');
  const dia = String(hoje.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
})();


  // Avança para a próxima etapa se os campos da etapa atual forem válidos
  nextStep(): void {
    if (this.currentStep === 1 && this.isStep1Valid()) {
      this.currentStep = 2;
    } else if (this.currentStep === 2 && this.isStep2Valid()) {
      this.currentStep = 3;
    }
  }

  // Volta para a etapa anterior
  prevStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

    registerWithGoogle(): void {
    const provider = new GoogleAuthProvider();

    signInWithPopup(this.auth, provider)
      .then((result) => {
        const additionalInfo = getAdditionalUserInfo(result);

        if (additionalInfo?.isNewUser) { // Se for um usuário novo, ele precisa preencher os dados do passo 1 e 2
          console.log('Novo usuário criado via Google.');           
          this.registerForm.patchValue({  // Preenche automaticamente o campo de email do formulário com o email do Google
            email: result.user.email
          });
                                                              // Mantém o usuário na tela de cadastro, mas você pode forçá-lo a ir para o passo 1 
                                                             // para terminar de digitar o Nome do Casal, Parceiro e Data do Casamento.
          this.currentStep = 1;                              // Retorna ao passo 1 para preencher os nomes
        } else {

          // Se o usuário já possuía uma conta vinculada a esse email do Google,
          // o Firebase faz login direto e nós o mandamos para o painel. 
          console.log('Usuário existente logado via Google.');
          this.router.navigate(['/home']);
        }
      })
      .catch((error) => {
        console.error('Erro na autenticação com Google:', error.message);
      });
  }


  // Validações específicas por tela para liberar os botões "Continuar"
  isStep1Valid(): boolean {
    const nomeCasal = this.registerForm.get('nomeCasal')?.valid;
    const nomeParceiro = this.registerForm.get('nomeParceiro')?.valid;
    return !!(nomeCasal && nomeParceiro);
  }

  isStep2Valid(): boolean {
    const controleData = this.registerForm.get('dataCasamento');
    if (!controleData || !controleData.value) return false;

    // Retorna verdadeiro apenas se o campo for válido E a data escolhida for maior ou igual a hoje
    return controleData.valid && controleData.value >= this.minData;

  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      // Captura os dados preenchidos pelo casal em todas as 3 etapas
      const dadosCadastro = this.registerForm.value;

      console.log('Enviando cadastro tradicional para o Spring Boot...', dadosCadastro);

      // URL do endpoint do seu backend Java
      const apiUrl = 'http://localhost:8080/api/casais';

      // Dispara a requisição HTTP POST para salvar no banco de dados
      this.http.post(apiUrl, dadosCadastro).subscribe({
        next: (resposta: any) => {
          console.log('Casal cadastrado com sucesso no banco relacional!', resposta);
          this.router.navigate(['/register']); // Rota da área logada do cliente
        },
        error: (erro: any) => {
          console.error('Erro ao conectar com o servidor Spring:', erro);
          alert('Houve um erro ao salvar os dados. Verifique a conexão com o servidor.');
        }
      });
    } else {
      console.warn('Formulário inválido. Verifique se todos os campos foram preenchidos.');
    }
  }

    getBackgroundImage(): string {
    switch (this.currentStep) {
      case 1:
        return '/imgs/photo1.jpg';
      case 2:
        return '/imgs/photo2.jpg';
      case 3:
        return '/imgs/photo3.jpg';
      default:
        return '/imgs/photo1.jpg';
    }
    }

  }
