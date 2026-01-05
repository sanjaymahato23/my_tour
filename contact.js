function validation(){

    let semail=0;


    let username=f2.fullname.value;
    let email=f2.email.value;
    let mobile=f2.mobile.value;

    if(username ==""){
        // name
        document.getElementById("usermsg").innerText="please enter first.."
        document.getElementById("username").style.border="3px solid red"
        return false
        // Prevents the form from submitting when input is invalid.
    }
    else{
        document.getElementById("usermsg").innerText=""
        document.getElementById("username").style.border="3px solid green"
    }
    if(email==""){
        alert("please enter email")
        return false
    }
    for(let i=0;i<email.length;i++){
        if(email.charCodeAt(i)==64){
            semail=1
        }
    }
    if(semail==0){
        alert("email must contain @")
        return false
    }
    if(email.endsWith(".com")==false){
        alert("email ending with .com")
        return false
    }
     if(mobile==""){
        alert("please enter mobile number")
        return false
     }
     if(mobile.length<10 || mobile.length>10){
        alert("mobile number should be 10 digits")
        return false
     }
    return true

}