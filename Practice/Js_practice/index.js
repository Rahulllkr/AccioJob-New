// let n=15;

// if(n % 3 === 0 && n % 5 === 0){
//     console.log("Hello World");
// }else if(n % 3 === 0){
//     console.log("Hello");
// }else if(n % 5 === 0 ){
//     console.log("World");
// }else{
//     console.log("Not Divisible with 3 or 5");
// }

// let arr = [10,20,30,40]
// for(let i = 0 ; i<=arr.length ; i++){
//     arr.pop();
// }
// console.log(arr);

// 1.Take a array and reverse it.

// let arr = [1,2,3,4,5,6]
// let newArr = []
// for(let i=arr.length-1 ; i>=0 ; i--){
//     newArr.push(arr[i])
// }
// console.log(newArr)
// let l = arr.length-1;

// for(let i=0 ; i<=parseInt(l/2) ; i++){
//     console.log(i,arr[i],arr[l-i]);
//     [arr[i],arr[l-i] = arr[l-i],arr[i]]

// }
// console.log(arr);

//2.Take two array and find the sum of corresponding element.

// let arr_1 = [1,2,3,4];
// let arr_2 = [4,3,2,1];
// let newArr = [];

// for(let i=0 ; i<=arr_1.length-1 ; i++){
//     newArr.push(arr_1[i]+arr_2[i])

// }
// console.log(newArr);

//3.Take an array and remove an element at all even index.

// let arr = [1,2,3,4,5,6,7,8]
// let newArr = [];

// for(let i=0 ; i<=arr.length-1 ; i++){
//     if(i % 2 != 0 ){
//         newArr.push(arr[i]);
// }
// console.log(newArr);

//4.Take An Array And Delete All Elements Of Array.

// let arr = [10,20,30,40]
// let newArr = [];
// for(let i = arr.length ; i>=0; i--){
//     if(arr[i] > 0 ){
//         arr.pop();
//     }
// }
// console.log(arr);

//5.Take an array and find all subarray with size 3.

// let array = [1,2,3,4,5,6,7,8,9,10,11]
// let subArray = [];

// for(let i=0 ; i<=array.length-3 ; i++){
//     subArray.push(array.slice(i,i+3));
// }
// console.log(subArray);

//6.Take an array and find all subarray

// let array = [1,2,3,4]

//7.check if an element exists in an array.

// let arr = [1,2,3,4,5,"a","b","c","d"]

// function check(item){
//     if(arr.includes(item)){
//         console.log(true);
//     }else{
//         console.log(false);
//     }

// }
// check("ba");

//8.Copy all elements of array1 to array2 and then multiply array1 element by 10 and array2 element by 5.

// let array_01 = [1,2,3,4,5]
// let array_02 = []

// for(let i=0 ; i<=array_01.length ; i++){
//     if(array_01[i] > 0){
//          array_02.push(array_01[i]);
//     }
// }
// for(let i=0 ; i<array_01.length ; i++){
//     array_01[i] = array_01[i]*10
// }
// for(let i=0 ; i<array_02.length ; i++){
//     array_02[i] = array_02[i]*5
// }
// console.log(array_01,array_02)

console.log(
  "===================================================== Recursion =========================================================="
);

// function countdown(num){
//     if(num == 0){
//         return "Rocket Launch"
//     }
//     console.log(num);
//     return countdown(num-1);

// }
// console.log(countdown(10));

//1.Write a JavaScript program to calculate the factorial of a number.

function factorial(x) {
  if (x === 1) {
    return 1;
  }
  return x * factorial(x - 1);
}
console.log(factorial(5));

//2.Write a JavaScript program to find the greatest common divisor (GCD) of two positive numbers using recursion.

function GCD(a, b) {
  if (b === 0) {
    return a;
  }
  // console.log(a,b,a%b)
  return GCD(b, a % b);
}

console.log(GCD(48, 18));

//3.Write a JavaScript program to get integers in the range (x,y) using recurtion.

function integersRange(x, y) {
  if (x + 1 >= y) {
    return [];
  }
  return [x + 1, ...integersRange(x + 1, y)];
}
console.log(integersRange(2, 9));

//4.sum of n number using recurtion.

function sumOfN(n) {
  if (n == 0) {
    return 0;
  }
  return n + sumOfN(n - 1);
}
console.log(sumOfN(9));

//5.sum of fibonachi nth term

function fibonachi(n) {
  if (n == 0 || n == 1) {
    return n;
  }
  return fibonachi(n - 1) + fibonachi(n - 2);
}
console.log(fibonachi(12));

//6.Sum of array elements

function sumOfArray(arr) {
  if (arr.length === 0) {
    return 0;
  } else {
    return arr.pop() + sumOfArray(arr);
  }
}
console.log(sumOfArray([1, 2, 3, 4, 5, 6]));

//7.Write a JavaScript program to compute the exponent of a number.

function exponent(a, n) {
  if (n === 0) {
    return 1;
  } else {
    console.log(a, n);
    return a * exponent(a, n - 1);
  }
}
console.log(exponent(3, 3));

//8.Write a Javascript program to check whether a number is even or odd.

function checkEvenOdd(num) {
  if (num < 0) {
    return Math.abs(num);
  }
  if (num === 0) {
    return `Even Number`;
  }
  if (num === 1) {
    return `Odd Number`;
  } else {
    console.log(num);
    return checkEvenOdd(num - 2);
  }
}
console.log(checkEvenOdd(9));

//9.reverse array using recurtion

function revArray(arr) {
  if (arr.length == 0) {
    return [];
  }
  return revArray(arr.slice(1)).concat(arr[0]);
}
console.log(revArray([5, 6, 7, 8, 9]));

//10.Remove duplicate items from an array

let arr = [1, 2, 3, 1, 2, 3, 4, 5];

// for(let i=0 ; i<=arr.length-1 ; i++){
//     if(arr[i] == arr[i++]){
//         newArr.push(arr[i])
//     }
// }
// console.log(newArr);

// for(let i=0 ; i<=arr.length-1 ; i++){
//     if(arr[i] == arr[i+1]){
//         [arr[i],arr[i+1]] = [arr[i+1],arr[i]]
//     }
// }
// console.log(arr);

// function removeDupes(arr){
//     let i = 0;
//     for(let j = 1 ; j<arr.length ; j++){
//         if(arr[i] !== arr[j]){
//             i++;
//            arr[i] = arr[j]
//         }
//     }
//     return arr.slice(0,i+1)

// }
// let array = [1,1,1,2,2,3,3,4,4,4,4]
// console.log(removeDupes(array));

// write a function is sorted or rotate
//[1,2,3,4,5]
//[4,5,1,2,3]

// function isSortedArray(arr){
// let count = 0;
// for(let i = 0 ; i<arr.length ; i++){
//     if(arr[i] > arr[i+1]){
//         count++;
//     }
// }
// if(arr[0]<arr[arr.length-1]){
//     count++
// }
// return count <=1;

// }
// console.log(isSortedArray([4,1,2,3]));

// find minimum short distance between two even positive number;
function minDist(arr) {
  let previous = -1;
  let minDistance = Infinity;
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > 0 && arr[i] % 2 === 0) {
      if (previous !== -1) {
        minDistance = Math.min(minDistance, i - previous);
      }
      previous = i;
    }
  }
  return minDistance === Infinity ? -1 : minDistance;
}
console.log(minDist([2, 4, 1, 6, 7]));

//find maximum element in the nested array and convert into 1d array;
let array = [
  [10, 20, 120],
  [-30, 100, -10],
  [60, -60, 90],
];
let max = -Infinity;
let Flat = [];
for (let i = 0; i < array.length; i++) {
  for (let j = 0; j < array.length; j++) {
    Flat.push(array[i][j]);
    if (array[i][j] > max) {
      max = array[i][j];
    }
  }
}
console.log(max);
console.log(Flat);


function sortInsert(arr,target){
    for(let i = 0 ; i < arr.length ; i++){
        if(arr[i] >= target){
            return i;
        }
    }
    return arr.length

}
console.log(sortInsert([1,3,5,6],2))