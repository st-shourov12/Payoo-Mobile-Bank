const loginBtn =  document.getElementById("login-btn");
loginBtn.addEventListener("click", function(event){
    event.preventDefault();
    const mobile = 12345678910 ;
    const pin = 1234 ;
    const mobileNumberValue = parseInt(document.getElementById("text-input").value);
    const pinNumberValue = parseInt(document.getElementById("pinNumber").value);

    if(mobileNumberValue === mobile && pinNumberValue === pin){
        window.location.href ="../home.html"
    };


});




// card

