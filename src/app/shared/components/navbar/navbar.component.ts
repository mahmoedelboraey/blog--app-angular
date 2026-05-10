// import { Component, Inject, PLATFORM_ID } from '@angular/core';
// import { isPlatformBrowser } from '@angular/common';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-navbar',
//   templateUrl: './navbar.component.html',
//   styleUrl: './navbar.component.css',
//   standalone: false,
// })
// export class NavbarComponent {

//   constructor(
//     private router: Router,
//     @Inject(PLATFORM_ID) private platformId: Object
//   ) {}
// user: any;

// ngOnInit() {
//   if (typeof window !== 'undefined') {
//     this.user = localStorage.getItem('user');
//   }
// }

// isLoggedIn(): boolean {
//   return !!this.user;
// }
//   logout() {
//     if (isPlatformBrowser(this.platformId)) {
//       localStorage.removeItem('user');
//     }
//     this.router.navigate(['/login']);
//   }
// }

import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  isLoggedIn(): boolean {

    if (isPlatformBrowser(this.platformId)) {

      return !!localStorage.getItem('user');

    }

    return false;
  }

  logout() {

    if (isPlatformBrowser(this.platformId)) {

      localStorage.removeItem('user');

    }

    this.router.navigate(['/login']);
  }

}