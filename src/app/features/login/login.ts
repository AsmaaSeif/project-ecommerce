import { Component, inject } from '@angular/core';
import{AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms'
import { Router, RouterLink } from '@angular/router';
import { LoginService } from '../../core/service/auth/login-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
 templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
errMsg:string='';
  IsLoading!:boolean
  private _LoginService  = inject(LoginService )
  private router = inject(Router);
 LoginForm = new FormGroup({
  email:new FormControl('',[Validators.required,Validators.email]),
  password:new FormControl('',[Validators.required,Validators.pattern(/^\w{6,}$/)]),
 });


 
 submitForm(){
    this.IsLoading=true;
          console.log(this.LoginForm)

  if(this.LoginForm.valid){
    //api
    this._LoginService.sendForm(this.LoginForm.value).subscribe(
      {
        next:(response)=>{
          console.log(response)
          if(response.message ==='success'){
              //save token in local staorage
              localStorage.setItem('token',response.token)
              //user data from token
              this._LoginService.decodedUserData();
              //navigate to home
              this.router.navigate(['/home'])
              this.IsLoading=false;
          }
          
        },
        error:(error)=>{
          console.log(error.error.message)
          this.errMsg =error.error.message;
                  this.IsLoading=false;

        }
      }
    )
  }else{
    this.LoginForm.markAllAsTouched();
     this.IsLoading = false;
  }
 }

}

