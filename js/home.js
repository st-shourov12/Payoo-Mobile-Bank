// add money

const addBtn = document.getElementById("add-money-btn");

addBtn.addEventListener("click", function(event){
    event.preventDefault();
    let money = parseFloat(document.getElementById("money").innerText);
    let addAmount = parseFloat(document.getElementById("addAmount").value); 
    const total = money + addAmount  ;
    document.getElementById("money").innerText = total;
    
});


// cashout money


const withdrawBtn = document.getElementById("wd-money-btn");

withdrawBtn.addEventListener("click", function(e){
    e.preventDefault();
    let money = parseFloat(document.getElementById("money").innerText);
    let cashOutAmount = parseFloat(document.getElementById("cashOutAmount").value); 
    const total = money - cashOutAmount  ;
    document.getElementById("money").innerText = total;
    
});


// send Money

const sendBtn = document.getElementById("send-money-btn");

sendBtn.addEventListener("click", function(e){
    e.preventDefault();
    let money = parseFloat(document.getElementById("money").innerText);
    let sendAmount = parseFloat(document.getElementById("sendAmount").value); 
    const total = money - sendAmount  ;
    document.getElementById("money").innerText = total;
    
});

// get bonus 


const bonusBtn = document.getElementById("bonus-btn");

bonusBtn.addEventListener("click", function(e){
    e.preventDefault();
    let money = parseFloat(document.getElementById("money").innerText);
    let bonus = parseFloat(document.getElementById("bonus").value); 
    const total = money + bonus  ;
    document.getElementById("money").innerText = total;
    
});



// Pay now

const payBtn = document.getElementById("pay-now-btn");

payBtn.addEventListener("click", function(event){
    event.preventDefault();
    let money = parseFloat(document.getElementById("money").innerText);
    let payAmount = parseFloat(document.getElementById("payAmount").value); 
    const total = money - payAmount  ;
    document.getElementById("money").innerText = total;
    
});