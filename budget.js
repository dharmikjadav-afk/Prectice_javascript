// Simple Budget Tracker: Track income and expenses to calculate the remaining balance.

// const transaction=[];
function bt(){
    let name=document.getElementById("name").value;
    let amount=document.getElementById("amount").value;
    if(name == "" || amount == ""){
        alert("please fill all the details");
        return ;
    }

    let type;
    if(amount<0)
    {
        type="expence";
    }
    else
    {
        type="income";
    }
    let transaction=JSON.parse(sessionStorage.getItem("items"));
    if(transaction==null)
    {
        transaction=[];
    }
    
    transaction.push
    (
        {
            name : name,
            amount : amount,
            type : type
        }
    );
    sessionStorage.setItem("items", JSON.stringify(transaction));
    let sum=0;
    let income=0;
    let expence=0;
    transaction.forEach((x) => {
        sum+=parseInt(x.amount)
        {
            if(x.type=="income")
            {
                income+=parseInt(x.amount);
            }
            else
            {
                expence+=parseInt(x.amount);
            }
        }
    });
    document.getElementById("balance").innerHTML=sum;
    document.getElementById("income").innerHTML=income;
    document.getElementById("expense").innerHTML=expence;
    let history=document.getElementById("list");
    let li=document.createElement("li");
    let text=document.createTextNode(name + " " + amount);
    li.appendChild(text);
    history.appendChild(li);
    document.getElementById("list").appendChild=history;
  
}