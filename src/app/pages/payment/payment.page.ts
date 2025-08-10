import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonButtons,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonList,
  IonListHeader,
  IonLabel,
  IonItem,
  IonRadio,
  IonButton,
  IonBackButton // ✅ Import correct
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.page.html',
  styleUrls: ['./payment.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonButton,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonBackButton, // ✅ ici aussi
    IonButtons,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonList,
    IonListHeader,
    IonLabel,
    IonItem,
    IonRadio
  ]
})
export class PaymentPage implements OnInit {
  reservation: any;
  total: number = 0;
  moyenPaiement: string = 'Wave';

  constructor(private router: Router) {
    const nav = this.router.getCurrentNavigation();
    this.reservation = nav?.extras?.state?.['reservation'];

    if (this.reservation) {
      const prixUnitaire = this.reservation.trajet.prix || 3000;
      this.total = prixUnitaire * this.reservation.nombrePlaces;
    }
  }

  ngOnInit() {}

  confirmerPaiement() {
    const confirmationData = {
      reservation: this.reservation,
      total: this.total,
      moyenPaiement: this.moyenPaiement,
    };
    this.router.navigate(['/confirmation'], { state: { confirmation: confirmationData } });
  }
}
