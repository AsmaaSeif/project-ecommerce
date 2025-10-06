import { Component, inject } from '@angular/core';
import{AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms'
import { RegisterService } from '../../core/service/auth/register-service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {
  errMsg:string='';
  IsLoading!:boolean
  private RegisterService = inject(RegisterService)
  private Router = inject(Router);
 RegisterForm = new FormGroup({
  name:new FormControl('',[Validators.required,Validators.minLength(3),Validators.maxLength(10)]),
  email:new FormControl('',[Validators.required,Validators.email]),
  password:new FormControl('',[Validators.required,Validators.pattern(/^\w{6,}$/)]),
  rePassword:new FormControl('',[Validators.required]),
  phone:new FormControl('',[Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)]),
 },{ validators:this.confirmPassword})


  // custom validation>> confirm password match

  confirmPassword(group:AbstractControl){
    let password=group.get('password')?.value;
    let rePassword=group.get('rePassword')?.value;
    if(password===rePassword){
      return null;
    }else{
      return{notMatch: true}
    }
  }

 submitForm(){
    this.IsLoading=true;
          console.log(this.RegisterForm)

  if(this.RegisterForm.valid){
    //api
    this.RegisterService.sendRequestForm(this.RegisterForm.value).subscribe(
      {
        next:(response)=>{
          console.log(response)
          if(response.message ==='success'){
              //navigate to login
              this.Router.navigate(['/login'])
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
    this.RegisterForm.markAllAsTouched()
  }
 }
}


