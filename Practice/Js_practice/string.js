// let str = "hello"

// for(let i=0 ; i<=str.length ; i++){
//     str = str[i] + str
// }
// console.log(str);

// let string = "kaka"
// string[0] = "P"
// console.log(string);



//* * * *
//* * * *
//* * * *

for(let i = 0 ; i <= 2 ; i++){
    let row = ''
    for(let j = 0 ; j <= 3 ; j++){
        row = row + "* "
    }
    console.log(row);
}


// reverseNumber : 12345 => 54321


const revNum = (num) => {
    let res = 0;
    while(num > 0){
        let lastDigit = num % 10
        res = res * 10 + lastDigit;
        num = Math.floor(num/10)
    }
    return res;

}
console.log(revNum(12345))

//Sum Till last digit
// ex :- 9876 => 9+8+7+6 = 30 => 3+0 =3

function sumDigit(num){
 while(num > 9){
    let res = 0;
    while(num > 0){
        let lastElement = num % 10;
        res = res + lastElement;
        num = Math.floor(num/10);
        
    }
    num = res;
}
    return num;
}
console.log(sumDigit(9876));


console.log("====== Recurtion =======");

// sum of n number using recurtion.

function sumOfN(n){
    
    if(n == 0){
        return 0;
    }
     return n + sumOfN(n-1);
    

}
console.log(sumOfN(9))

//sum of fibonachi nth term

function fibonachi(n){
    if(n == 0 || n == 1){
        return n
    }
    return fibonachi(n-1) + fibonachi(n-2);

}
console.log(fibonachi(12));


let str = "This is a simple string to count the"
let sorted = str.split(" ")
let count = 0
console.log(sorted);
// [ 'This', 'is', 'a', 'simple', 'string' ]
for(let i=1 ; i<=sorted.length ; i++){
    
    count = i;
}
console.log(count);





