import {create} from "./Class.js"

let CompleteName = new create('Ganesh', 'Thakur', 'Pune');
console.log(CompleteName.completename());
console.log(CompleteName.location());

let CompleteNamenew = new create('Sunanda', 'Thakur', 'Pune');
console.log(CompleteNamenew.completename());
console.log(CompleteNamenew.location());