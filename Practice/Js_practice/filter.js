// const month = ["January" , "February" , "March" , "April" , "May" , "June" , "July" , "August" , "September" , "October" , "November" , "December"]

// const itemsFiltered = month.filter((value) => {
//     // console.log(value)
//     return value.length >= 5;
// })
// .map((months,index) => {
//     // console.log(months);
//     return months
// })

// console.log(itemsFiltered);


// Ek array hai [1, 2, 3, 4, 5, 6] → sirf even numbers filter karo.

// const num = [1, 2, 3, 4, 5, 6]

// const numFil = num.filter((value) => {

//     if(value % 2 === 0){
//         return value;
//     }
// })

// console.log(numFil);

// Ek array hai [10, 20, 30, 40, 50] → numbers greater than 25 filter karo.

// let num = [10,20,30,40,50]

// const filterNum = num.filter((value) => {
//     return value >= 25;
// })

// console.log(filterNum)


//Ek array hai ['apple', 'banana', 'grape', 'kiwi'] → words with length > 5 filter karo.

// let words = ['apple', 'banana', 'grape', 'kiwi'];

// let wordsFilter = words.filter((value) => {
//     return value.length >=5
// })

// console.log(wordsFilter);


const findCost = (N) => {
  let totalCost = 0;
// console.log("Hello")
  while (N > 0) {
    const groups = Math.ceil(N / 3); 
    totalCost += groups;  
    console.log(totalCost)          
    N -= groups;                    
  }
  
  return totalCost;
};

console.log(findCost(3))