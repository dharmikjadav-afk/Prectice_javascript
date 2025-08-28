function display(val){
    document.getElementById("display").value += val ;
}

function clearSacren(){
    document.getElementById("display").value = "" ;  
}

function solve(){
    let x = document.getElementById("display").value;
    let y = eval(x)

    document.getElementById("display").value = y;
}

function backspace(){
    let x = document.getElementById("display").value ;
    document.getElementById("display").value = x.slice(0, -1);
}