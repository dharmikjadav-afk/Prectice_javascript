// Intersection of Two Arrays: Find and return the common elements between two arrays.
const arr1=["Apple", "Banana", "Mango", "orange"];
const arr2=["Apple", "graps", "Banana", "pineapple", "papita", "Orange"];

function inter(){

   let section = arr1.filter((value) => arr2.includes(value));
   document.getElementById("result").innerHTML="Array 1:"+arr1;
   document.getElementById("result1").innerHTML="Array 2:"+arr2;
   document.getElementById("result2").innerHTML="common :"+section;
}