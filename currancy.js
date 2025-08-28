// Currency Converter: Design a currency converter with static exchange rates for simplicity.

function rutous(){
    let rupee=parseInt(document.getElementById("ru").value);
    let ruus= rupee/87.41;
    document.getElementById("us").value=+ruus;
}

function ustoru(){
    let dollar=parseInt(document.getElementById("us").value);
    let usru=dollar*87.41;
    document.getElementById("ru").value=+usru;
}