
document.getElementById('signform').addEventListener('submit', function(e){
    e.preventDefault();

   
    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById('Confirmpasssword').value;

    let passwordError = document.getElementById("passwordError");
    let confirmPasswordError = document.getElementById('ConfirmpassswordError');
    let message = document.getElementById('message');

    if (!tekshir(password)) {
        passwordError.textContent = 'Sizning kiritgan parolingiz talabga mos emas';
        return;
    } else {
        passwordError.textContent = '';
    }

    if (password !== confirmPassword) {
        confirmPasswordError.textContent = "Parollar mos emas";
        return;
    } else {
        confirmPasswordError.textContent = '';
    }

    message.style.color = 'green';
    message.textContent = "Muvaffaqiyatli ro'yxatdan o'tdingiz";
});

document.getElementById("password").addEventListener('focus', function(){
    document.getElementById("password-Hint").style.display = 'block';
});

document.getElementById('password').addEventListener('blur', function(){
    document.getElementById("password-Hint").style.display = 'none';
});


document.getElementById('password').addEventListener('input', function(){
    let password = this.value;
    let passwordKuchi = document.getElementById('password-Kuchi');
    let kuch = getPasswordKuchi(password);

    passwordKuchi.innerHTML = '';
    if (kuch) {
        let div = document.createElement('div');
        div.className = kuch; 
        passwordKuchi.appendChild(div);
    }
});


function tekshir(password){
    let regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
}


function getPasswordKuchi(password) {
    if (password.length < 8) return 'weak';
    if (password.match(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/)) return 'strong';
    return 'medium';
}
