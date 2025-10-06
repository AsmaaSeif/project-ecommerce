import { Component, inject } from '@angular/core';
import { ResetPasswordService } from '../../core/service/auth/forgetpassword/reset-password-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-forget-password-component',
  imports: [ReactiveFormsModule ],
templateUrl: './forget-password-component.html',
  styleUrl: './forget-password-component.scss'
})
export class ForgetPasswordComponent {
    IsLoading:boolean=false ;
    errMsg:string='';
    step:number = 1;
    private readonly _ResetPasswordService= inject (ResetPasswordService);
        private readonly router= inject (Router);


    forgetPasswordForm:FormGroup = new FormGroup({
      email:new FormControl('',[Validators.required, Validators.email])
    })

    submitForgetPassword(){
     this.IsLoading=true;
     this._ResetPasswordService.forgetPassword(this.forgetPasswordForm.value).subscribe({
      next:(res)=>{
        this.IsLoading =false
        if(res.statusMsg =='success'){
        this.step = 2
       }
      },error:(err)=>{
        this.errMsg = err.error.message
        this.IsLoading= false
      }
     })
    }

     resetCodeForm:FormGroup = new FormGroup({
      resetCode:new FormControl('',[Validators.required, Validators.pattern(/^[0-9]{4,}$/)])
    })
    submitResetCode(){
      this.IsLoading=true;
     this._ResetPasswordService.resetCode(this.resetCodeForm.value).subscribe({
      next:(res)=>{
       this.IsLoading = false;
       if(res.status =='Success'){
        this.step = 3
       }
      },
      error:(err)=>{
       this.errMsg=err.error.message;
       this.IsLoading = false
      }
     })
    }

     resetPasswordForm:FormGroup = new FormGroup({
      email:new FormControl('',[Validators.required, Validators.email]),
      newPassword:new FormControl('',[Validators.required]),
    })

    submitNewPassword(){
     this.IsLoading=true;
     this._ResetPasswordService.resetPassword(this.resetPasswordForm.value).subscribe({
      next:(res)=>{
        this.IsLoading =false
        if(res.token){
        this.router.navigate(['/login'])
       }
      },error:(err)=>{
        this.errMsg = err.error.message
        
        this.IsLoading= false
      }
     })
    }

}
