import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Brands } from './features/brands/brands';
import { Cart } from './features/cart/cart';
import { Products } from './features/products/products';
import { Login } from './features/login/login';
import { Register } from './features/register/register';
import { Logout } from './features/logout/logout';
import { Categories } from './features/categories/categories';
import { NotFound } from './features/not-found/not-found';
import { ProductDetails } from './features/product-details/product-details';
import { authGuard } from './core/guards/auth-guard';
import { ForgetPasswordComponent } from './features/forget-password-component/forget-password-component';
import { loggedInGuard } from './core/guards/logged-in-guard';
import { Checkout } from './features/checkout/checkout';
export const routes: Routes = [

{ path:"", redirectTo:"/home",pathMatch:"full" },
{path:"home",component:Home,title:"Home"},
{path:"products",component:Products,title:"Products"},
{path:"productDetails/:id",component:ProductDetails,title:"Product Details"},
{path:"brands", component:Brands,title:"Brands"},
{path:"categories", component:Categories,title:"Categories"},
{path:"cart", component:Cart,title:"Cart",canActivate:[authGuard]},
{path:"checkout/:id", component:Checkout,title:"Checkout",canActivate:[authGuard]},
{path:"login", component:Login,title:"Login", canActivate:[loggedInGuard]},
{path:"register", component:Register,title:"Register",canActivate:[loggedInGuard]},
{path:"reset password", component:ForgetPasswordComponent,title:"resetpassword",canActivate:[loggedInGuard]},
{path:"logout", component:Logout,title:"Logout"},
{path:"**",component:NotFound,title:"Not Found"}


];
