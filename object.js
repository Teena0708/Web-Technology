const user = {
name : 'John',
address : {
    city :'Noida',
    State : 'UP'
}
}
console.log(user.name);
console.log(user.address.city);
  
let person = {
    name1 : "John",
    age : 20,
    isEmployed : true,
    greet : function(){
        console.log("Hello"+this.name1);
        console.log(this);
        let innergreet = function() {
            console.log("Hellloo"+ this.name1);
            console.log(this); 
        }
        innergreet();
    }                                              //this is with arrow function --->lexical
}
person.greet();


class Person{
    constructor(name,age){
        this.name = name;
        this.age = age;
    }
}

let arr = [1,2,3];
let [a,b] = arr;
console.log(a,b);

const data = [5];
const [x,y=10] = data;
console.log(x); //5
console.log(y); //10


const person  = {
    name : "JOhn",
    Branch : "CS",
    Roll : "60"
}
const { name,Roll } = person;
console.log(Roll);
const{Roll,name} = person
const{a,b,c} = person
console.log(a);        //undefined


const {name:fullname,Roll}=person;
console.log(fullname);


