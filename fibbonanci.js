function fibo() {
    let range = parseInt(document.getElementById("text").value);

    if (isNaN(range) || range <= 0) {
        alert("Enter a valid positive number for the range.");
        
    }

    let seq = [];

    let a = 0, b = 1, c;

     if (range >= 1) seq.push(a);
     if (range >= 2) seq.push(b);

    for (let i = 2; i < range; i++) {
        c = a + b;
        seq.push(c);
        a = b;
        b = c;
    }

    document.getElementById("nanci").innerHTML = seq;
}
