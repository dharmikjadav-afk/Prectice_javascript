// Array Sorting: Sort an array of numbers in ascending or descending order using the sort() method.

const numbers=[];

function ascending()
{
    let num=document.getElementById("input").value;
   

    numbers.push(num);
    document.getElementById("array").innerHTML="Numbers you added:"+numbers;
    let sorted=numbers.sort((a, b)=>a-b);
    document.getElementById("result").innerHTML="Ascending order:"+sorted;
     let sorted1=numbers.sort((a, b)=>b-a);
    document.getElementById("result1").innerHTML="Descending order:"+sorted1;
}
