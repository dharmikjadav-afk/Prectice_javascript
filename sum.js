// Sum and Average of Array Elements: Calculate the sum and average of elements in an array.
let arr1=[];

function sum(){
    let numbers=document.getElementById("num1").value;
    arr1.push(numbers);
    let sum = 0;
    let average;
    for(let i=0; i<arr1.length; i++){
         sum += parseInt(arr1[i]);
    }

    average=sum/arr1.length
     
    document.getElementById("result").innerHTML="sum:"+sum;
    document.getElementById("result1").innerHTML="average:"+average;
}