//1-masala

//  function palindrom(str) {

//   let togri = str
//   let reversee = str.split("").reverse().join("")
//   if(togri === reversee){
//     return true
//   }
//   return false
//  }
//  console.log(palindrom("level"));
//  console.log(palindrom("apple"));

//2-masala

// function toBinary(number) {
//   return number.toString(2)
// }
// console.log(toBinary(13));

//3-masala

// function swapElement(array, num1, num2) {
//   [array[num1], array[num2]] = [array[num2], array[num1]];
//   return array;
// }
// console.log(swapElement([1, 22, 13, 4], 1, 3));


//4-masala


// function chastota(str) {
//     let result = {}
//     let array = str.split("")

//     for (let i = 0; i < array.length; i++) {
//         let harf = array[i].toLowerCase()
//         if(harf === " ")continue
//         let count = result[harf] || 0
//         count++
//         result[harf] = count
        
//     }
//     return result
// }
// console.log(chastota("javascript"));



//5-masala

// function Anagram(str1,str2) {
//    let text1 = str1.split("").sort().join()
//    let text2 = str2.split("").sort().join()
//     if(text1 === text2){
//         return true
//     }else{
//         return false
//     }
   
// }
// console.log(Anagram("hello","world"));
// console.log(Anagram("silent","listen"));
// console.log(Anagram("hello","elolh"));



//8-masala


// function findTwoSum(array,target) {
//   let result = []
//   for (let i = 0; i < array.length; i++) {
//    for (let j = i+1; j < array.length; j++) {
//     if(array[i] + array[j] == target){
//       result.push(array[i],array[j])
//     }
//    }
//   }
//   return result
// }
// console.log(findTwoSum([2,7,11,15],9));


//9-masala


// function longestConsecutive(array) {
//     let result = []
//     for (let i = 0; i < array.length; i++) {
//         if(array[i] < array[i+1]){
//             result.push(array[i])
//         }else{
//             result.push(array[i])
//             break
//         }
//     }
//     return result
// }
// console.log(longestConsecutive([1,4,200,2,3]));
// console.log(longestConsecutive([1,8,200,220,3]));


// 10-masala

// function sumPositivesAndNegatives(array) {
//   let positive_Sum = 0;
//   let negative_Sum = 0;
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] > 0) {
//       positive_Sum += array[i];
//     } else {
//       negative_Sum += array[i];
//     }
//   }
//   return { positiveSum: positive_Sum, negativeSum: negative_Sum };
// }
// console.log(sumPositivesAndNegatives([1, -2, 3, -4, 5]));




function maxSubArrSum(array) {
   let maxSum = array.sort((a,b) => a-b)
   let MaxSum = maxSum[0]
   let result = []
   for (let i = 0; i < array.length; i++) {
    for (let j = i+1; j <= array.length; j++) {
       let resultt = array.slice(i,j)
       let yigindi = resultt.reduce((a,b) => a+b,0)

       if(yigindi>MaxSum){
MaxSum =  yigindi
result = resultt
       }
    }
   }
    return result
}
console.log(maxSubArrSum([-2,1,-3,4,-1,2,1,-5,4]));
