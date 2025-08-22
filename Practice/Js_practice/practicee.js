// // console.log("===== Question 1 =====")

// // function count(str){
// //     let count = 0
// //     for(let i=0 ; i<=str.length ; i++ ){
// //         if(
// //             i == "a" || "e" || "i" || "o" || "u"
// //         ){count = count+i

// //         }
// //     }

// // }
// // console.log(count("word"));



// // const findMissingNumber = (arr) => {

// //     for(let i = 0 ; i<arr.length ; i++){
// //         if(arr[i]== arr[i+1]){
// //             return i

// //         }
// //     }
// // }



// // console.log(findMissingNumber([1,2,3,5]))


// // const s1 = "geek"
// // const s2 = "gesek"


// //target = 9
// //output = [0,1]

// const arr = [4,4,3,11,5,2]

// for(let i = 0 ; i<=arr.length ; i++){
//     for(let j = 1 ; j<=arr.length ; j++){
//         if(arr[i] + arr[j] == 9 ){
//             console.log(i,j);
//         }};
// };



// //Q.Next Greater element(Stack)
// const arr1 = [4,5,2,10,8]
// //output = [5,10,10,-1,-1]
// let max;
// for(let i = 0 ; i<=arr1.length ; i++){
//     if(arr1[i]>arr1[i+1]){
//         max =arr[i+1]
//     }
// }
// console.log(max);


// //calculate nCr
// function factorial(num){
//   if(num == 0 && num == 1){
//     return 1
//   }else{
//     let fact = 1
//     for(let i =2 ; i<=num ; i++){
//       fact = fact*i
//     }
//     return fact
//   }
// }
// function nCr(n,r){
//   if(r > n){
//     return 0
//   }else{
//     return factorial(n)/(factorial(r)*factorial(n-r));
//   }
// }
// console.log(nCr(5,2))

//Array Operations : sum , average , maximum

// function Operations(arr,n){
// let array = [-11,2,3,4,5,6]
// let length = array.length
// console.log(length)
// let sum = 0
// let average = 0
// let maximum = 0

// for(let i=0 ; i<=array.length ; i++){
//   if(array[i] >= 0 || array[i] <= 0){
//   sum = sum + array[i];
//   average = Math.floor(sum/array.length)
  
//   }
//   if(array[i+1]>array[i]){
//     maximum = array[i+1]
//   }
// }
// }
// console.log(Operations(sum,average,maximum));


//Print alphabets n times in acending order
// A
// BB
// CCC
// DDDD
let n = 4
n = parseInt(n)

for(let i=1 ; i<=n ; i++){
  console.log(String.fromCharCode(64+i).repeat(i));
}

//Print an array using recursive approch

let array = [1,2,3,4]

function recur(array){
  if(array.length === 0){
    return array
  }
  return array[0] + recur(array.slice(1))
}
console.log(recur(array))







