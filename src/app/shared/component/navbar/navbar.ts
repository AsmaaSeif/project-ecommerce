import { Component } from '@angular/core';
import { FlowbiteService } from '../../../core/service/flowbite-service';
import { initFlowbite } from 'flowbite';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LoginService } from '../../../core/service/auth/login-service';
import { CartService } from '../../../core/service/cart/cart-service';



@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {
    cartNumber:number=0 ;
 constructor(private flowbiteService: FlowbiteService, private cart:CartService, private LoginService:LoginService) {}
  IsLogedIn!:boolean;

  ngOnInit(): void {
    this.LoginService.UserData.subscribe({
      next:(res)=>{
        if(res !== null){
          this.IsLogedIn=true;
        }else{
          this.IsLogedIn=false;
        }
      }
    })


    this.cart.cartNumber.subscribe({
      next:(res)=>{
       console.log(res)
       this.cartNumber= res
      }
    })

 
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();

    });
  }

  signout(){
    this.LoginService.logOut();
  }
  }

