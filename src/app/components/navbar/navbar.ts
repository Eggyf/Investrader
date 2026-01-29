import { Component } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIconModule, MatIcon } from '@angular/material/icon';
@Component({
  selector: 'app-navbar',
  imports: [MatIconModule, MatIcon, MatIconButton],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

}
