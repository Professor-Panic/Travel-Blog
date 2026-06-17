function Factorial(n){
    if(n==0){
        return 1;
    }
    else{
        return n*Factorial(n-1);
    }
};
fin
let x=Factorial(5);
console.log(x);