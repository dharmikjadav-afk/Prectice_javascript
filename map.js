// Array Mapping: Use the map() method to double each element in an array.

const arr=[];

function mapping(){
    let elem=parseInt(document.getElementById("num").value);
    arr.push(elem);
    let double=arr.map((x)=>x*2);
    document.getElementById("result").innerHTML="Numbers you added:"+arr;
    document.getElementById("result1").innerHTML="Double numbered:"+double;
}