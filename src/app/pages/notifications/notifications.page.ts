import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonList, IonItem, IonLabel, IonIcon, IonMenuButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.page.html',
  styleUrls: ['./notifications.page.scss'],
  standalone: true,
  imports: [IonIcon, IonLabel, IonItem, IonList, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonMenuButton]
})
export class NotificationsPage implements OnInit {
  notifications = [
    {
      titre: 'Confirmation de réservation',
      message: 'Votre réservation pour Dakar ➔ Thiès est confirmée.',
      date: 'Aujourd\'hui à 10h00'
    },
    {
      titre: 'Changement d’horaire',
      message: 'Le départ pour Saint-Louis est décalé à 11h30.',
      date: 'Hier à 18h45'
    }
  ];

  constructor() { }

  ngOnInit() {
  }

}
