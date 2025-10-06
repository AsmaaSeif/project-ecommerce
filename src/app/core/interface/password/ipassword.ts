export interface IPassword extends IResetPassword {
     newPassword: string
}
export interface IResetCode {
  resetCode: string
}

export interface IResetPassword {
  email: string
}

