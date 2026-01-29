import { Component, signal } from '@angular/core';
import { Router } from "@angular/router";
import { MatButtonModule } from "@angular/material/button"
import { MatIconModule } from '@angular/material/icon'

@Component({
  selector: 'app-homepage',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage {
  constructor(private router: Router) {

  }
  name = signal("Eggyfh")
  login = signal(false)
  getStart = () => {
    if (!this.login()) {
      this.router.navigate(['/login'])
    }
    else {
      this.router.navigate(['/dashboard'])
    }
  }
}
