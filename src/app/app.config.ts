import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth'; // Importações da autenticação
import { provideHttpClient } from '@angular/common/http';




const firebaseConfig = {
apiKey: "AIzaSyB3O-4pjTq-bk_nOHas_U-mJrDsOIolpkc",
  authDomain: "seu-casamento-a3139.firebaseapp.com",
  projectId: "seu-casamento-a3139",
  storageBucket: "seu-casamento-a3139.firebasestorage.app",
  messagingSenderId: "34843371044",
  appId: "1:34843371044:web:283d252069871d45c75ab1",
  measurementId: "G-WHBV121210"
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideAuth(() => getAuth()), // Ativa o serviço de autenticação
    provideHttpClient() // <-- Adicione esta linha aqui para liberar o uso do HTTP
  ]
};
