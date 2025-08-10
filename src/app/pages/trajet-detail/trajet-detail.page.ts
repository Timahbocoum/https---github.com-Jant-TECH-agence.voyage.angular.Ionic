import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonBackButton, IonButtons, IonCard, IonCardHeader, IonCardTitle, IonButton, IonCardContent, IonCardSubtitle } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-trajet-detail',
  templateUrl: './trajet-detail.page.html',
  styleUrls: ['./trajet-detail.page.scss'],
  standalone: true,
  imports: [IonCardSubtitle, IonCardContent, IonButton, IonCardTitle, IonCardHeader, IonCard, IonButtons, IonBackButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class TrajetDetailPage implements OnInit {
  trajet: any;

  constructor(private router: Router) { 
    const nav = this.router.getCurrentNavigation();
    this.trajet = nav?.extras?.state?.['trajet'];
  }
  
    goToReservation() {
    this.router.navigate(['/reservation'], { state: { trajet: this.trajet } });
  }
  ngOnInit() {
  }

}
