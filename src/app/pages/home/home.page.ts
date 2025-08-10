import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonGrid, IonCol, IonRow, IonCardTitle, IonIcon, IonCardHeader, IonCard, IonMenuButton } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonCard, IonCardHeader, IonIcon, IonCardTitle, IonRow, IonCol, IonGrid, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonMenuButton]
})
export class HomePage implements OnInit {

  constructor(private router: Router) { }
   goToPlanning() {
    this.router.navigate(['/planning']);
  }

  goToReservations() {
    this.router.navigate(['/mes-reservations']);
  }

  goToNotifications() {
    this.router.navigate(['/notifications']);
  }

  goToSettings() {
    this.router.navigate(['/settings']);
  }

  ngOnInit() {
  }

}
