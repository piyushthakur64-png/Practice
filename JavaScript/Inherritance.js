/*
Inherritance is process of accesing the properties and varible from parent class
To use this we need to use keyword extends, it will extends properties from parent to child class
and we need to import parent class too provide information to child*/

import{create} from "./Class.js"

//we have class pet


class pet extends create{

    constructor(fname,lname,locate){
        super(fname,lname,locate);
    }
//Method Overriding
    location(){
        return 'Autrallia'
    }

}
let Pet = new pet('Jimmy', 'Dog', 'Bangalore');
console.log(Pet.completename());
console.log(Pet.location());

