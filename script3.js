function validate(e){
    var email=documet.getElementById("email").value
    var password=documet.getElementById("password").value
    var message=document.getElementById("message")
    var msg=""
    if(email===""){
        msg="please enter an email"
        message.style.color="red"
    }

}