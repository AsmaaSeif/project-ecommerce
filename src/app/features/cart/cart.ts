import { Component, inject, OnInit } from '@angular/core';
import { CartService } from '../../core/service/cart/cart-service';
import { IcartProduct } from '../../core/interface/cart/icart-product';
import { CurrencyPipe } from '@angular/common';
  import { ToastrService } from 'ngx-toastr';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterLink],
templateUrl: './cart.html',
  styleUrl: './cart.scss'
})
export class Cart implements OnInit {
  cartId!:string;
  productList:IcartProduct[]=[];
  totelPrice:number=0;
  private cart = inject(CartService);
  private toaster= inject (ToastrService)
  private router = inject(Router);




  getCart(){
     this.cart.getCartProducts().subscribe({
      next:(res)=>{
       this.cartId= res.data._id;
       this.totelPrice= res.data.totalCartPrice;
       this.productList=res.data.products;
       this.cart.cartNumber.next(res.numOfCartItems)
      },error:(err)=> {
        console.log(err)
      },
     })
  }

  removeItem(id:string){
    this.cart.deleteProductCart(id).subscribe({
     next:(res)=>{
       this.toaster.success('product deleted')
       this.getCart();
     },
     error:(err)=>{
      console.log(err)
     }
    })
  }


  updateProduct(count:number, id:string){
   this.cart.updateProducts(count,id).subscribe({
      next:(res)=>{
       this.toaster.success('product updated successfully..')
       this.getCart();  
      },
      error:(err)=>{
       console.log(err)
      }
   })
  }


  clearCart(){
   this.cart.clearCart().subscribe({
    next:(res)=>{
      this.getCart()
    },
     error:(err)=>{
       console.log(err)
      }
   })
  }



goToCheckout() {
  this.router.navigate(['/checkout', this.cartId]);
}


  ngOnInit(): void {
    this.getCart();
  }
}
