import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonBackButton, IonButtons, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.page.html',
  styleUrls: ['./confirmation.page.scss'],
  standalone: true,
  imports: [IonButton, IonCardContent, IonCardTitle, IonCardHeader, IonCard, IonButtons, IonBackButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class ConfirmationPage implements OnInit {
  confirmation: any;
  codeReservation: string = '';

  constructor(private router: Router) { 
     const nav = this.router.getCurrentNavigation();
    this.confirmation = nav?.extras?.state?.['confirmation'];

    this.codeReservation = this.generateCode();
  }

  ngOnInit() {
  }
   generateCode(): string {
    return Math.random().toString(36).substr(2, 8).toUpperCase(); // Ex: "A7K9TZ1X"
  }

}
