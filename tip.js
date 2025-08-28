// Tip Calculator: Calculate the tip amount and total bill based on user input.

function tip_calculator(){
    let amount=parseFloat(document.getElementById("amount").value);
    let tip=parseFloat(document.getElementById("tip").value);
    let tip_amount=(amount*tip)/100;
    let gst_amount=(amount*18)/100;
    let total=amount+tip_amount+gst_amount;
    document.getElementById("bill_amount").innerHTML = amount;
    document.getElementById("bill_tip").innerHTML = tip_amount;
    document.getElementById("gst_amount").innerHTML=gst_amount;
    document.getElementById("total_bill").innerHTML=total;
}