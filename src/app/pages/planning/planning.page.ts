import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonIcon, IonList, IonItem, IonLabel, IonMenuButton } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-planning',
  templateUrl: './planning.page.html',
  styleUrls: ['./planning.page.scss'],
  standalone: true,
  imports: [IonLabel, IonItem, IonList, IonIcon, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonMenuButton]
})
export class PlanningPage implements OnInit {

  searchQuery: string = '';

  plannings = [
    { id: 1, depart: 'Dakar', destination: 'Thiès', heureDepart: '08:00', placesDispo: 12 },
    { id: 2, depart: 'Dakar', destination: 'Saint-Louis', heureDepart: '09:30', placesDispo: 5 },
    { id: 3, depart: 'Dakar', destination: 'Ziguinchor', heureDepart: '06:00', placesDispo: 20 },
  ];

   filteredPlannings() {
    if (!this.searchQuery) return this.plannings;
    return this.plannings.filter(t =>
      t.destination.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  openTrajetDetail(trajet: any) {
    // Passer les données via navigation si besoin
    this.router.navigate(['/trajet-detail'], { state: { trajet } });
  }

  constructor(private router: Router) { }

  ngOnInit() {
  }

}
