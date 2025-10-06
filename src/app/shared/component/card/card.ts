import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OnSalePipe } from '../../pipe/on-sale-pipe';
import { CartService } from './../../../core/service/cart/cart-service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-card',
  imports: [RouterLink,UpperCasePipe,  CurrencyPipe, OnSalePipe],
templateUrl: './card.html',
  styleUrl: './card.scss'
})
export class Card {
 @Input() productData:any;
 private cart =inject (CartService) ;
 private toaster= inject(ToastrService)

 AddProduct(id:string){
  this.cart.addProductToCart(id).subscribe({
    next:(res)=>{
      console.log(res)
      this.cart.cartNumber.next(res.numOfCartItems)
      this.toaster.success(res.message,"success")
    }, 
    error:(err)=>{
     console.log(err)
     this.toaster.error(err.error.message,"Error")
    }
  })
 }
}
