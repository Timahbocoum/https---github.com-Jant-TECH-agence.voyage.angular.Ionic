import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

import {
  IonApp,
  IonRouterOutlet,
  IonToolbar,
  IonHeader,
  IonTitle,
  IonLabel,
  IonIcon,
  IonMenu,
  IonContent,
  IonList,
  IonMenuToggle,
  IonItem,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [
    CommonModule, // ✅ pour *ngFor et *ngIf
    RouterModule, // ✅ pour [routerLink]
    IonItem,
    IonList,
    IonContent,
    IonIcon,
    IonLabel,
    IonTitle,
    IonHeader,
    IonToolbar,
    IonApp,
    IonRouterOutlet,
    IonMenu,
    IonMenuToggle
  ],
})
export class AppComponent {
  public appPages = [
    { title: 'Accueil', url: '/home', icon: 'home' },
    { title: 'Planning', url: '/planning', icon: 'calendar' },
    { title: 'Mes Réservations', url: '/mes-reservations', icon: 'list' },
    { title: 'Notifications', url: '/notifications', icon: 'notifications' },
    { title: 'Paramètres', url: '/settings', icon: 'settings' },
  ];

  constructor() {}
}
