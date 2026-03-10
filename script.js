document.addEventListener("DOMContentLoaded", function () {
    let signIn = document.getElementById("signin");

    signIn.addEventListener("click", function () {
        let usn = document.getElementById("username").value.trim();
        let pass = document.getElementById("password").value.trim();
        let position = document.getElementById("password");
        
        let errorBefore = document.getElementById("msgError");
        if (errorBefore) {
            errorBefore.remove();
        }

        const createError = (message) => {
            let msgError = document.createElement("p");
            msgError.id = "msgError";
            msgError.style.color = "red";
            msgError.style.fontSize = "12px";
            msgError.style.marginLeft = "5px";
            msgError.style.textAlign = "left";
            msgError.textContent = message;
            return msgError;
        };

        const validPass = "12345";

        if (usn === "" || pass === "") {
            position.after(createError("Username atau Password Tidak Boleh Kosong"));
        } 
        else if (isNaN(pass)) {
            position.after(createError("Password Harus Berupa Angka!"));
        }
        else if (pass !== validPass) {
            position.after(createError("Password Salah!"));
        } 
        else {
            window.open("https://www.instagram.com/nchlsju/");
        }
    });
});