let name="Vaibhavi";
let age=44;
let college="ABC";
console.log(name +" ,"+ age +  ", " + college);
console.log("Hello world");

let a=67;      //number
console.log("Value:", a, "Datatype:",typeof a);

let b="Hello vaibhs";      //string
console.log("Value:", b, "Datatype:",typeof b);

let c=true;      //boolean
console.log("Value:", c, "Datatype:",typeof c);

let d;      //Undefined
console.log("Value:", d, "Datatype:",typeof d);

let e=null;   //null   
console.log("Value:", e, "Datatype:",typeof e);

let f=6778905443256789n;      //bigint
console.log("Value:", f, "Datatype:",typeof f);

let g=[10,20,30,40];          //array
console.log("Value", g, "Datatype:",typeof g);

let h={
    name:"Vaibhavi",    //object
    age:56
};
console.log("Value:", h, "Datatype:",typeof h);

function greet(){
    console.log("hello");    //function
}
greet();

let j=new Date();  //date
console.log("value:" , j,"Datatype:",typeof j);

let y=20;
let k=5;
console.log(y+k); //addition
console.log(y-k); //subtraction
console.log(y*k); //multiplication
console.log(y/k); //division
console.log(y%k); //remainder
console.log(y**k);  //power
console.log(y>k); //greater than
console.log(y<k); //less than
console.log(y==k); //equal to
console.log(y!=k); //not equal to
console.log(y>10 && k<10); //logical and
console.log(y>10 || k<3); //logical or

let username=prompt("Vaibhavi");
console.log("hello" + username);

alert("Registration successful");

let number=10;
if(number>0){
    console.log("Number is positive");
}else if(number<0){
    console.log("Number is negative");
}else{
    console.log("Number is zero");
}

let dayNumber=4;
switch(dayNumber){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    default:
        console.log("Invalid day ");
}

for(let i=1;i<=10;i++){  //for loop
    console.log(i);
}

let q=1;{      //while loop
    while(q<=10);
    console.log(q);
    q++;
}

let n=1;
do{       //do while
    console.log(n);
    n++;
}
while(n<=2);

function add(a,b){  //function with parameters
    console.log(a+b);
}
add(10,20);

let colors=["pink","red","blue"];
colors.push("green");  //adds at the end
console.log(colors);
colors.pop();   //removes from the end
console.log(colors);
colors.shift();   //removes from the start
console.log(colors);
colors.unshift("maroon");    //adds at the start
console.log(colors);
console.log(colors.length);
console.log(colors[0]);

let message="Welcome to my world";
console.log(message.length);
console.log(message.toUpperCase());
console.log(message.toLowerCase());
console.log(message.includes("my")); //checks if it contains that word or notand gives ans in boolean
console.log(message.slice(0,6));











