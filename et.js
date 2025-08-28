// Remove Duplicates: Remove duplicate values from an array using a Set or other techniques.

const arr=["apple", "banana", "apple", "mango", "orange", "Banana"];

function set(){
    let remove=[...new Set(arr)];
    document.getElementById("result").innerHTML="Elements in array:"+arr;
    document.getElementById("remove").innerHTML="remove duplicate from array:"+remove;
}