const checkBox = document.getElementById("checkBox")
const visaBtn = document.getElementById("visaBtn")
const masterCardBtn = document.getElementById("masterCardBtn")
const payPal = document.getElementById("payPal")
const checkBoxOutput = document.getElementById("checkBoxOutput")
const submitBtn = document.getElementById("submitBtn")
const radioBoxOutput  = document.getElementById("radioBoxOutput")

submitBtn.onclick = function () {
    if (checkBox.checked) {
        checkBoxOutput.innerText = 'Subscribed'
    } else {
        checkBoxOutput.innerText = 'Not Subscribed'
    }

    if(visaBtn.checked){
        radioBoxOutput.innerText= 'Visa card selected'
    } else if(masterCardBtn.checked) {
        radioBoxOutput.innerText = 'MasterCard selected'
    } else if (payPal.checked){
        radioBoxOutput.innerText = 'PayPal selected'
    } else{
        radioBoxOutput.innerText = 'No payment card selected'
    }
}