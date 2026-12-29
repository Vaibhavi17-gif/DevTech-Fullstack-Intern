console.log("print");
let a=10;
let b=5;
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(a**b);
console.log(a>b);
console.log(a<b);
console.log(a==b);
console.log(a!=b);
console.log(a>5 && b>3);
console.log(a>5 || b>3);

let username=prompt("Vaibhavi");
console.log("hello" + username);

for(let i=5;i<=10;i++){       //for loop
    console.log(i);
}

let j=1;
while(j<=10){            //while loop
    console.log(j);
    j++;
}

let k=1;                 //do while loop
do{
    console.log(k);
    k++;
}
while(k<=10);

let n=5;
for(let i=1;i<n;i++){       //pyramid
    let row="";
    for(let j=1;j<=n-i;j++){
     row+=" ";
    }
    for(let k=1;k<=2*i-1;k++){
     row+="*";
    }
    console.log(row);
}
for(let i=n;i>=1;i--){
    let row="";
    for(let j=1;j<=n-i;j++){
        row=row+" ";
    }
    for(let k=1;k<=2*i-1;k++){
        row=row+"*";
    }
    console.log(row);

}

for(let i=1;i<=3;i++){            //square
    let row="";
    for(let j=1;j<=3;j++){
        row+="*";
    }
    console.log(row);
}

for(let i=1;i<=3;i++){          //hollow square
    let row="";
    for(let j=1;j<=3;j++){
        if(i==1||i==3|| j==1|| j==3)
            row="*";
        else{
            row=" ";
        }
    }
    console.log(row);
}

