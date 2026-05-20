function validateForm(){
    var name=document.forms["regForm"]["name"].value;
    var email=document.forms["regForm"]["email"].value;
    var password=document.forms["regForm"]["password"].value;

    if(name==""){
        alert("name must be filled out");
        return false;
    }
    if(email==""){
        alert("email must be filled out");
        return false;
    }
    if(password.length<6){
        alert("Password muct be atleast 6 characters");
        return false;
    }
    alert("registration Successful!!");
    return true;
}