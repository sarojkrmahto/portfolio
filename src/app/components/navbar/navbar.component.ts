import { Component } from '@angular/core';
import { ThemeService } from '../../theme.service';

@Component({
    selector: 'app-navbar',
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
    constructor(public themeService: ThemeService) {}
    menuOpen = false;
    closeMenu(): void { this.menuOpen = false; }
}
