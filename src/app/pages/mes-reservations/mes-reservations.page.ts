import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonCard, IonCardHeader, IonCardTitle, IonBackButton, IonCardSubtitle, IonCardContent, IonItem, IonLabel, IonSelectOption, IonButton, IonList, IonIcon, IonMenuButton } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mes-reservations',
  templateUrl: './mes-reservations.page.html',
  styleUrls: ['./mes-reservations.page.scss'],
  standalone: true,
  imports: [IonIcon, IonList, IonLabel, IonItem, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonMenuButton]
})
export class MesReservationsPage implements OnInit {

  reservations = [
    {
      trajet: { depart: 'Dakar', destination: 'Thiès', heureDepart: '08:00' },
      nombrePlaces: 2,
      reference: 'AB1234CD'
    },
    {
      trajet: { depart: 'Dakar', destination: 'Saint-Louis', heureDepart: '10:00' },
      nombrePlaces: 1,
      reference: 'XY9876ZT'
    }
  ];


  constructor(private router: Router) {
   
   }

  ngOnInit() {
  }
  
    openReservationDetail(reservation: any) {
    this.router.navigate(['/reservation-detail'], { state: { reservation } });
  }
}
