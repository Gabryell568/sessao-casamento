import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';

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

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      nomeCasal: ['', Validators.required],
      nomeParceiro: ['', Validators.required],
      dataCasamento: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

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

  // Validações específicas por tela para liberar os botões "Continuar"
  isStep1Valid(): boolean {
    const nomeCasal = this.registerForm.get('nomeCasal')?.valid;
    const nomeParceiro = this.registerForm.get('nomeParceiro')?.valid;
    return !!(nomeCasal && nomeParceiro);
  }

  isStep2Valid(): boolean {
    return !!this.registerForm.get('dataCasamento')?.valid;
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      console.log('Cadastro concluído com sucesso:', this.registerForm.value);
      // Aqui entrará a integração com o back-end futuramente
    }
  }
}

