import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonBackButton,
  IonCard,
  IonCardHeader,
  IonButtons,
  IonCardContent,
  IonButton,
  IonCardTitle
} from '@ionic/angular/standalone';

import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular'; // ✅ BON import

@Component({
  selector: 'app-reservation-detail',
  templateUrl: './reservation-detail.page.html',
  styleUrls: ['./reservation-detail.page.scss'],
  standalone: true,
  imports: [
    IonCardTitle,
    IonButton,
    IonCardContent,
    IonButtons,
    IonCardHeader,
    IonCard,
    IonBackButton,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule
  ]
})
export class ReservationDetailPage implements OnInit {
  reservation: any;

  constructor(
    private router: Router,
    private alertCtrl: AlertController // ✅ CORRECT
  ) {
    const nav = this.router.getCurrentNavigation();
    this.reservation = nav?.extras?.state?.['reservation'];
  }

  ngOnInit() {}

  async annulerReservation() {
    const alert = await this.alertCtrl.create({
      header: 'Confirmation',
      message: 'Voulez-vous vraiment annuler cette réservation ?',
      buttons: [
        {
          text: 'Non',
          role: 'cancel',
          cssClass: 'secondary'
        },
        {
          text: 'Oui',
          handler: () => {
            this.router.navigate(['/mes-reservations']);
          }
        }
      ]
    });

    await alert.present();
  }
}
