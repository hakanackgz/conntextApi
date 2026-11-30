interface Account{
    fullName:string,
    email:string,
    birthDate:string,
    phone:string,
    password:string,
    passwordConfirm:string
}

interface AccountsSate{
    accounts:Acount[]
}

export type {AccountsSate,Account}