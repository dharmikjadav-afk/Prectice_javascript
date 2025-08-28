function pri(){
    let a=parseInt(document.getElementById("n1").value);
    let abc = true
    let array = []
    for(let i=2; i<a; i++){
   array.push(i)
document.getElementById("pr").innerHTML = array + "This is the reson why its not prime."
        if(a%i==0){
            abc= false;
        }
        
    }

    if(abc == true){
       document.getElementById("primes").innerHTML = a + " prime"
    }else{
        document.getElementById("primes").innerHTML = a + " not prime"
    }
}