import { Component,Input } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  @Input() isLoggedIn: boolean = false;

  @Input() cartNumber: number = 0;

  constructor() { }

  signOut() {
    console.log('Signing out...');
}
}
