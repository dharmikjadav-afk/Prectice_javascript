// Temperature Converter: Develop a converter to switch between Celsius and Fahrenheit.

function cetofa(){
    let celsius=parseInt(document.getElementById("ce").value);
    let cefa=(celsius * 9/5) + 32;
    document.getElementById("fa").value=+cefa;
}

function fatoce(){
    let fahrenheit=parseInt(document.getElementById("fa").value);
    let face=(fahrenheit - 32) * 5/9;
    document.getElementById("ce").value=+face;
}