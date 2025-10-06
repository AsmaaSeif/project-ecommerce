import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment.development';

@Component({
  selector: 'app-allorders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './allorders.html',
  styleUrl: './allorders.scss'
})
export class Allorders implements OnInit {

  private http = inject(HttpClient);
  orders: any[] = [];
  isLoading = true;
  errorMsg = '';

  ngOnInit(): void {
    this.getAllOrders();
  }

  getAllOrders() {
    const userId = localStorage.getItem('userId'); // تأكدي إنك بتخزّنيه وقت الـ login

    if (!userId) {
      this.errorMsg = 'User not logged in!';
      this.isLoading = false;
      return;
    }

    this.http.get(`${environment.baseUrl}orders/user/${userId}`).subscribe({
      next: (res: any) => {
        this.orders = res;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('❌ Error fetching orders:', err);
        this.errorMsg = err.error?.message || 'Failed to load orders';
        this.isLoading = false;
      }
    });
  }
}
