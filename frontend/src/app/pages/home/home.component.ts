import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import Keycloak from 'keycloak-js';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  private readonly keycloak = inject(Keycloak);
  username = signal<string>('');

  ngOnInit() {
    const token = this.keycloak.tokenParsed;
    this.username.set(token?.['preferred_username'] || token?.['email'] || 'User');
  }

  logout() {
    this.keycloak.logout({ redirectUri: 'http://localhost:4200' });
  }
}
