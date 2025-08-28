function add(){
    let a= parseInt(document.getElementById("n1").value);
    let b= parseInt(document.getElementById("n2").value);
    let result=a+b;
    document.getElementById("res").innerHTML = "Addition Of Two Numbers :- " + result ;
}

function sub(){
    let a= parseInt(document.getElementById("n1").value);
    let b= parseInt(document.getElementById("n2").value);
    let result=a-b;
    document.getElementById("res").innerHTML = "Substraction Of Two Numbers :- " + result ;   
}

function multi(){
    let a= parseInt(document.getElementById("n1").value);
    let b= parseInt(document.getElementById("n2").value);
    let result=a*b;
    document.getElementById("res").innerHTML = "Multiplication Of Two Numbers :- " + result ;   
}

function div(){
    let a= parseInt(document.getElementById("n1").value);
    let b= parseInt(document.getElementById("n2").value);
    let result=a/b;
    document.getElementById("res").innerHTML = "Division of Two Numbers :- " + result ;   
}

function per(){
    let a= parseInt(document.getElementById("n1").value);
    let b= parseInt(document.getElementById("n2").value);
    let result=a*b/100;
    document.getElementById("res").innerHTML = "Percentage of Two Numbers :- " + result ;   
}

