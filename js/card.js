const add = document.getElementById("add-section")
const cashout = document.getElementById("cashout-section");

const transfer = document.getElementById("transfer-section");
const getBonus = document.getElementById("bonus-section");
const payBill = document.getElementById("pay-section") ;

const transaction = document.getElementById("transaction-section");


document.getElementById("add").addEventListener("click", function(e){
    document.getElementById("add-section").style.display = "block";
    document.getElementById("add").classList.add("active-class");
    cashout.style.display = "none";
    transfer.style.display = "none";
    getBonus.style.display = "none";
    payBill.style.display = "none";
    transaction.style.display = "none";

    // remove class
    document.getElementById("cash").classList.remove("active-class");
    document.getElementById("transfer").classList.remove("active-class");
    document.getElementById("get-bonus").classList.remove("active-class");
    document.getElementById("paybill").classList.remove("active-class");
    document.getElementById("transaction").classList.remove("active-class");



});

document.getElementById("cash").addEventListener("click", function(e){
    document.getElementById("cashout-section").style.display = "block";
    document.getElementById("cash").classList.add("active-class");
    add.style.display = "none";
    transfer.style.display = "none";
    getBonus.style.display = "none";
    payBill.style.display = "none";
    transaction.style.display = "none";

    // remove class
    document.getElementById("add").classList.remove("active-class");
    document.getElementById("transfer").classList.remove("active-class");
    document.getElementById("get-bonus").classList.remove("active-class");
    document.getElementById("paybill").classList.remove("active-class");
    document.getElementById("transaction").classList.remove("active-class");


});

document.getElementById("transfer").addEventListener("click", function(e){
    document.getElementById("transfer-section").style.display = "block";
    document.getElementById("transfer").classList.add("active-class");
    cashout.style.display = "none";
    add.style.display = "none";
    getBonus.style.display = "none";
    payBill.style.display = "none";
    transaction.style.display = "none";

    // remove class
    document.getElementById("cash").classList.remove("active-class");
    document.getElementById("add").classList.remove("active-class");
    document.getElementById("get-bonus").classList.remove("active-class");
    document.getElementById("paybill").classList.remove("active-class");
    document.getElementById("transaction").classList.remove("active-class");


});

document.getElementById("get-bonus").addEventListener("click", function(e){
    document.getElementById("bonus-section").style.display = "block";
    document.getElementById("get-bonus").classList.add("active-class");
    cashout.style.display = "none";
    transfer.style.display = "none";
    add.style.display = "none";
    payBill.style.display = "none";
    transaction.style.display = "none";


    // remove class
    document.getElementById("cash").classList.remove("active-class");
    document.getElementById("transfer").classList.remove("active-class");
    document.getElementById("add").classList.remove("active-class");
    document.getElementById("paybill").classList.remove("active-class");
    document.getElementById("transaction").classList.remove("active-class");

});

document.getElementById("paybill").addEventListener("click", function(e){
    document.getElementById("pay-section").style.display = "block";
    document.getElementById("paybill").classList.add("active-class");
    cashout.style.display = "none";
    transfer.style.display = "none";
    getBonus.style.display = "none";
    add.style.display = "none";
    transaction.style.display = "none";

    // remove class
    document.getElementById("cash").classList.remove("active-class");
    document.getElementById("transfer").classList.remove("active-class");
    document.getElementById("get-bonus").classList.remove("active-class");
    document.getElementById("add").classList.remove("active-class");
    document.getElementById("transaction").classList.remove("active-class");


});

document.getElementById("transaction").addEventListener("click", function(e){
    document.getElementById("add-section").style.display = "block";
   document.getElementById("transaction").classList.add("active-class");
    cashout.style.display = "none";
    transfer.style.display = "none";
    getBonus.style.display = "none";
    payBill.style.display = "none";
    add.style.display = "none";

    // remove class
    document.getElementById("cash").classList.remove("active-class");
    document.getElementById("transfer").classList.remove("active-class");
    document.getElementById("get-bonus").classList.remove("active-class");
    document.getElementById("paybill").classList.remove("active-class");
    document.getElementById("add").classList.remove("active-class");

});