interface User {
  id: number;
  name: string;
  surname: string;
  email: string;
  age: number;
  job: string;
  status: false;
  image: string;
}

interface UserState{
    users:User[]
}

export type {User,UserState}