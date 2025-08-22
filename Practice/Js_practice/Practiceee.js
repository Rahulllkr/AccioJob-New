
// let n = 10
// for( i = 1; i<=n ; i++){
//     console.log(i)
// }

// let n = 5
// let sum = 0;
// for(i = 1 ; i<=n ; i++){
//     sum = sum+i
     
// }
// console.log(sum)



// let input = 10
// let subtotal = 0;
// for(i = 1; i<=input ; i++){
//     subtotal = subtotal+i;
// }

// console.log(subtotal)

// let input = 5;
// let factorial = 1;
// for(i = 1 ; i<=input ; i++)
//     {factorial = factorial*i;}
// console.log(factorial)


// let input = 20;


// for(i = 1 ||i % 1 !== 0 ; i<=input ; i = i+2){


//    console.log(i);

// }


// let n = 78965
// let count = 0;
// while(n>0){
//    n = Math.floor( n/10)
//    count++;
// }
// console.log(count)


// let dub = [1,2,3,4,5,6,2,3,4,6]
// let newarray = [];
// for(i = 0 ; i<=dub.length-1 ; i++){
//     if(!newarray.includes(dub[i])){
//         newarray.push(dub[i]);
//     }
// }
// console.log(newarray);


// let arr1 = [1,3,5]
// let arr2 = [2,4,6]
// let mergearray = [...arr1 , ...arr2]
// let smallindex = 0;

// //[1,3,5,2,4,6]
// for(let i= 0 ; i<mergearray.length ; i++){
//    if(mergearray[smallindex] > mergearray[i]){
//       smallindex = mergearray[i]

//    }
// }



let arr = [8,3,5,4];
for(let i = 0 ; i<arr.length ; i++){
    let smallestelement = i;
    for(let j = i ; j<arr.length ; j++){
        if(arr[j]<arr[smallestelement]){
            [arr[j], arr[smallestelement]] =[
                arr[smallestelement] , arr[j]
            ]
            smallestelement = j;
        }
    }

}
console.log(arr)





console.log("===== murge sorting ======")

// let sortedArr1 = [54,47,65,12,45,74,56]

// let breakMerge = (arr) => {

//     let sortedArr1Length = arr.length;

//     let Midlength = Math.ceil(sortedArr1Length/2);

//     let LHS = arr.slice(0,Midlength);
//     let RHS = arr.slice(Midlength);
    
// }
// breakMerge(sortedArr1);


console.log("========== Practice ==========")

let array = [10,20,50,20]
let lenght = array.length
let sum = 0
for(let i=0; i<=array.length; i++){
    if(array[i]>0){
        sum = sum + array[i]
    }
}
console.log(sum/lenght)

console.log("========== Question Insertion sort ==========")


let array_01 = [12,11,13,5,6]
for(let i = 1; i<array_01.lenght ; i++){
    const arrelement = array_01[i];
    let j = i-1;
    while(j>=0 && array_01[j]>arrelement){
        const temp = array_01[j]
        array_01[j] = array_01[j+1]
        array_01 = temp;
        j--;
    }


}

console.log(array_01);


console.log("========== Question for Practice  ==========")
function triangle(a,b,c){
    if(a==b && b==c && c==a){
        return "equilateral";
    }else if(a < b || c && b<c||a && c<a||b){
        return "isosceles"
    }
}
console.log(triangle(40,50,60))




console.log("========== Question for Practice  ==========")

// 1. let word = "Hello World"; => dlroW olleH (reverse string)
// 2. let word = "Hello World This is me"  => me is This World Hello (reverse string)
// 3. let word = "apple banana apple orange banana apple" => apple (most frequent word)
// 4. let word = "aaabbcddd" => a3b2c1d3 (count of each word)

// console.log("ANSWER 1")
// function reverse(str){
//     return str.split("").reverse().join("")
// }
// console.log(reverse("Hello World"));


// console.log("ANSWER 2")
// function rev(word){
//     return word.split(" ").reverse().join(" ")
// }
// console.log(rev("Hello world This is me"));





console.log("===== Question 1 =====")
// let word = "javascript"
// let count = 0
// function count(){
//     let count = 0
//     for(let i=0 ; i<=word.lenght ; i++ ){
//         if(
//             i == a || e || i || o || u
//         ){count = count+i

//         }
//     }

// }
// count();
// console.log(count);




function revStr(str){
    if(str.length == 0){
        return "";
    }
    return revStr(str.substring(1))+ str[0];

}
console.log(revStr("Hello"));


let str = "Hello"
console.log(str.slice(1))





































