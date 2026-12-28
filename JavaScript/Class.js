export class create {

    constructor(fname,lname,locate){
        this.fname = fname
        this.lname = lname
        this.locate = locate
    }

    completename(){
        return this.fname+ ' ' +this.lname


    }

    location(){
        return this.locate

    }

}

// let CompleteName = new create('Ganesh', 'Thakur', 'Pune');
// console.log(CompleteName.completename());
// console.log(CompleteName.location());

// let CompleteNamenew = new create('Sunanda', 'Thakur', 'Pune');
// console.log(CompleteNamenew.completename());
// console.log(CompleteNamenew.location());
