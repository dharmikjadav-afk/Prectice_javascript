// Array Filtering: Filter out even or odd numbers from an array using JavaScript’s filter() method.
const array=[];
function even_odd(){
    
    let num=parseInt(document.getElementById("num").value);
    array.push(num);
    let even=array.filter((x)=>x%2===0);
    let odd=array.filter((x)=>x%2!==0);
    document.getElementById("result").innerHTML="Numbers you added:"+array;
    document.getElementById("even").innerHTML="Even number:"+even;
    document.getElementById("odd").innerHTML="Odd number:"+odd;
}