

import { Component, signal, OnInit, OnDestroy, inject } from '@angular/core'; // Adicionado: inject
import { Auth, GoogleAuthProvider, signInWithPopup } from '@angular/fire/auth';
import { RouterLink } from "@angular/router"; // Adicionado: Firebase Auth

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent implements OnInit, OnDestroy {
  protected readonly title = signal('sessao-casamento');

// Injeção do serviço de Autenticação do Firebase
  private auth = inject(Auth);

  // 1. Array apontando para a pasta public/imgs
  protected readonly imagensFundo = [
    '/imgs/photo1.jpg',
    '/imgs/photo2.jpg',
    '/imgs/photo3.jpg'
  ];

  // 2. Controla o índice da imagem ativa
  protected imagemAtivaIndex = signal(0);
  private intervaloId: any;

  ngOnInit(): void {
    // 3. Temporizador para mudar a foto a cada 4 segundos
    this.intervaloId = setInterval(() => {
      const proximoIndex = (this.imagemAtivaIndex() + 1) % this.imagensFundo.length;
      this.imagemAtivaIndex.set(proximoIndex);
    }, 4000);
  }

  ngOnDestroy(): void {
    // 4. Limpa o timer ao sair do componente
    if (this.intervaloId) {
      clearInterval(this.intervaloId);
    }
  }

   // 4. Nova função para realizar o login com Google
  async logarComGoogle() {
    const provider = new GoogleAuthProvider();
    try {
      const resultado = await signInWithPopup(this.auth, provider);
      console.log('Usuário autenticado com sucesso:', resultado.user);
      // Aqui você pode adicionar o redirecionamento pós-login
    } catch (erro) {
      console.error('Erro ao autenticar com o Google:', erro);
    }
  }
}







