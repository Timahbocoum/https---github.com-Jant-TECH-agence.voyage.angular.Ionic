import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonBackButton, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonItem, IonLabel, IonSelectOption, IonButton, IonButtons } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reservation',
  templateUrl: './reservation.page.html',
  styleUrls: ['./reservation.page.scss'],
  standalone: true,
  imports: [IonButtons, IonButton, IonLabel, IonItem, IonCardContent, IonCardSubtitle, IonCardTitle, IonCardHeader, IonCard, IonBackButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonSelectOption]
})
export class ReservationPage implements OnInit {
   trajet: any;
  nombrePlaces: number = 1;
  placesOptions: number[] = [1, 2, 3, 4, 5];

  constructor(private router: Router) {
    const nav = this.router.getCurrentNavigation();
    this.trajet = nav?.extras?.state?.['trajet'];
   }

  ngOnInit() {
  }
   goToPayment() {
    const reservationData = {
      trajet: this.trajet,
      nombrePlaces: this.nombrePlaces
    };
    this.router.navigate(['/payment'], { state: { reservation: reservationData } });
  }

}
