import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet , CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('My-IPO-Watch');

  // Example nav items; adjust structure to match your actual nav item shape
  protected navItems: { open: boolean; [key: string]: any }[] = [
    { open: false },
    { open: false }
  ];

  toggleMenu(): void {
    // Logic to toggle the menu
  }

  toggleDropdown(index: number): void {
    if (index < 0 || index >= this.navItems.length) {
      return;
    }
    this.navItems[index].open = !this.navItems[index].open;
  }
  toggleTheme(): void {}

  openAccount(): void {}

  openMessages(): void {}

  focusSearch(): void {}

  share(): void {}

}
