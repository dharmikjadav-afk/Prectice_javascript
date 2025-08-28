function palindrom_checker(){
    let a=document.getElementById("text").value;
    let result = a.toLowerCase();
    let b=result.split("").reverse().join("");
    if(a==''){
        alert("Enter number or word.")
    }
    else if(result==b){
        document.getElementById("palandrom").innerHTML="This is a palandrome";
    }
    else{
        document.getElementById("palandrom").innerHTML="This is not a palandrome";
    }
}