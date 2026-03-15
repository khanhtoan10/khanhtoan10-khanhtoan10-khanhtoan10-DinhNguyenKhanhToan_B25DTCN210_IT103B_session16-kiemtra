let email = document.getElementById("email")
let password = document.getElementById("password")
let rePassword = document.getElementById("rePassword")
let btn = document.getElementById("btn")

btn.onclick = function(){

    let user = {
        email: email.value,
        password: password.value,
        rePassword: rePassword.value
    }

    console.log("user:", user)

}