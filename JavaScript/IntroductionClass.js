/* Class is collection of Data,Method,Script and Variables.
We can access the class with Object

We will use this for reusable purpose
*/

//Structure of class

// class Automation {

//      fullname(){
        
    
//     }
// }

class Automation{

    fullname(){
       
       
        return 'Playwright Automation';
    }

    age(){
        return 20;
    }

}

//creating object to access class

let automation = new Automation()
console.log(automation.fullname());
console.log(automation.age());

//Contructor
//When we will create the object the defualt constructor will get created.
//To make it reusabel we need to create paramatrized constructor
//this keyworkd is used to acces the variable globally

// class create {

//     constructor(fname,lname,locate){
//         this.fname = fname
//         this.lname = lname
//         this.locate = locate
//     }

//     completename(){
//         return this.fname+ ' ' +this.lname


//     }

//     location(){
//         return this.locate

//     }

// }

// let CompleteName = new create('Ganesh', 'Thakur', 'Pune');
// console.log(CompleteName.completename());
// console.log(CompleteName.location());

// let CompleteNamenew = new create('Sunanda', 'Thakur', 'Pune');
// console.log(CompleteNamenew.completename());
// console.log(CompleteNamenew.location());


