import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonList, IonItem, IonLabel, IonSelectOption, IonIcon, IonMenuButton } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: true,
  imports: [IonIcon, IonLabel, IonItem, IonList, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonSelectOption, IonMenuButton]
})
export class SettingsPage implements OnInit {
  notificationsEnabled = true;
  selectedLang = 'fr';


  constructor(private router: Router) { }

  ngOnInit() {
  }
   deconnexion() {
    // Logique de déconnexion à implémenter si besoin
    this.router.navigate(['/login']);
  }
}
