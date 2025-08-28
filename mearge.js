// Merging Sorted Arrays: Merge two sorted arrays into a single sorted array.

let arr1=[];
let arr2=[];


function merge(){
    let num1=parseInt(document.getElementById("num1").value);
    arr1.push(num1);
    let num2=parseInt(document.getElementById("num2").value);
    arr2.push(num2);
   let merge = arr1.concat(arr2)
    let sort1=merge.sort((a, b)=>a-b);
    document.getElementById("result").innerHTML="Array 1:"+arr1;
    document.getElementById("result1").innerHTML="Array 2:"+arr2;
    document.getElementById("result2").innerHTML=" Sorted Merge Array :"+sort1;

}