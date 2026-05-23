export interface Iuser{
    name:{
      title:string,
      first:string,
      last:string
    },
    gender:string,
    city:string,
    postcode:number
  }


  export interface UserResponse {
  data: {
    data: Iuser[];
  };
}