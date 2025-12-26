export default class userModel{
    constructor(id,name,email,password){
        this.id=id,
        this.name=name;
        this.email=email;
        this.password=password;
    }
    static register(name,email,password){

        const user = new userModel(name,email,password);
        users.push(user);
        

    }
    static login(email,password){

    const user=  users.find(user=>user.email==email && user.password==password);
      if(!user){
        return "User not found"
      }else{
       return user;
      }

    }
}

const users = [
    new userModel(1,"Adarsh","adarshsharma9696@gmail.com","Adarsh12"),
    new userModel(2,"Addy","addy9696@gmail.com","Addy12")
]