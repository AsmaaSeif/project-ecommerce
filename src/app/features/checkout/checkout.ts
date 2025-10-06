import { Component, inject, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ChekoutService } from '../../core/service/checkout/chekout-service';
import { CartService } from '../../core/service/cart/cart-service'; // ✅ استيراد خدمة الكارت

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss'
})
export class Checkout implements OnInit {
  errMsg: string = '';
  isLoading = false;
  cartId!: string;

  private chekOut = inject(ChekoutService);
  private cartService = inject(CartService); // ✅

  checkoutForm = new FormGroup({
    details: new FormControl('', [Validators.required]),
    phone: new FormControl('', [Validators.required]),
    city: new FormControl('', [Validators.required]),
  });

  ngOnInit(): void {
    this.getCartId();
  }

 getCartId() {
  this.cartService.getCartProducts().subscribe({
    next: (res: any) => { //  عرفنا إن res نوعه any عشان نتجنب مشكلة الـ types
      this.cartId = res?.data?._id || null; //  استخدمنا ?. لتجنب الخطأ لو data مش موجودة
      console.log(' Cart ID from API:', this.cartId);
    },
    error: (err) => {
      console.error(' Error getting cart ID:', err);
      this.errMsg = 'Cannot retrieve your cart.';
    }
  });
}


  submitForm() {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    console.log(' Sending checkout with cartId:', this.cartId);

    this.chekOut.CheckoutSession(this.checkoutForm.value, this.cartId).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        if (res.status === 'success') {
          console.log(' Payment session created:', res);
          window.location.href = res.session.url;
        } else {
          this.errMsg = 'Unexpected response from server.';
        }
      },
      error: (err) => {
        this.isLoading = false;
        console.error(' Checkout error:', err);
        this.errMsg = err.error?.message || 'Checkout failed.';
      }
    });
  }
}
