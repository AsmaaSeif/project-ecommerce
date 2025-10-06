import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { ProductService } from '../../core/service/products/product-service';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../core/service/cart/cart-service';

ActivatedRoute
@Component({
  selector: 'app-product-details',
  imports: [],
templateUrl: './product-details.html',
  styleUrl: './product-details.scss'
})
export class ProductDetails implements OnInit {
  private _ProductService = inject(ProductService)
  private activated = inject(ActivatedRoute);
  dataDetails:WritableSignal<any>=signal({});
  Id!:string|null ;
    private cart =inject (CartService) ;
   private toaster= inject(ToastrService)
  
  getProductId() {
    this.activated.paramMap.subscribe(
      {
        next:(res)=>{
        // this.Id=  ParamUrl.get('id');
        //         console.log(this.Id)
        this.Id=res.get('id')

      }
      })
    
  }
  getDetails(){
    this._ProductService.getProductDetails(this.Id).subscribe({
      next:(res)=>{
        // this.dataDetails=res.data;
        // console.log(this.dataDetails)
        this.dataDetails.set(res.data);
      }
    })
  }
  ngOnInit(): void {
    this.getProductId();
    this.getDetails();
  }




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
