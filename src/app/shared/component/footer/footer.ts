import { Component,Input } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
 // مثال: لو عايزة تعرفي لو المستخدم مسجل دخول
  @Input() isLoggedIn: boolean = false;

  // مثال: عدد العناصر في الكارت
  @Input() cartNumber: number = 0;

  constructor() { }

  // لو عايزة إضافة وظائف مستقبلية مثل تسجيل الخروج
  signOut() {
    console.log('Signing out...');
    // هنا تحطي منطق تسجيل الخروج
}
}
