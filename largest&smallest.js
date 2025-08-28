// Find the Largest and Smallest Element: Find and return the largest and smallest elements in an array.

let array=[]

function minmax()
{
    let num=parseInt(document.getElementById("num").value);
    array.push(num);
    let sorted=array.sort((a, b)=>a-b);
    document.getElementById("result").innerHTML="Numbers you added:"+array;
    array.sort((a, b) => a - b);
    document.getElementById("result1").innerHTML="smallest number:"+array[0];
    document.getElementById("result2").innerHTML="largest number:"+array[array.length-1];
}