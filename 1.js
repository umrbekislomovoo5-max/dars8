document.getElementById('signform').addEventListener('submit',function(e){
    e.preventDefault();
    let username=document.getElementById("username").value
    let email=document.getElementById("email").value
    let password=document.getElementById("password").value
    let confrimpassword=document.getElementById('Confirmpasssword').value
    let message=document.getElementById('message').value
    let passwordError=document.getElementById("passwordError").value
    let Confirmpasssworderrror=document.getElementById('ConfirmpassswordError').value


    let passwordtekshirish=tekshir(password)
    if(!passwordtekshirish){
        passwordError.textContent='sizning kiritgan kodingiz berilgantalablarga mos emas'
        return}else{
            passwordError.textContent=" "
        }
     if(!password==confrimpassword){
        Confirmpasssworderrror.textContent="kiritgan kodingiz mos emas"
     }else{
        Confirmpasssworderrror.textContent=" "
     }
     message.textContent.style.color='green'
     message.textContent="mufaqiyatli ro'yxatdan o'tdingiz"
})
document.getElementById("password").addEventListener('focus',function(){
    document.getElementById("password-Hint").style.display='block'
})
document.getElementById('password').addEventListener('blur',function(){
    document.getElementById("password-Hint").style.display='none'
})
document.getElementById('password').addEventListener('input',function(){
    let password=this.value;
    let passwordkuchi=document.getElementById('password-Kuchi');
    let kuch=getpasswordkuchi(password);
    passwordkuchi.innerHTML = '';
    if(kuch){
        let kuchili=document.createElement('div')
        kuchili.className=kuch;
        passwordkuchi.appendChild(kuchili)}
})
function  tekshir(password){
                let regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
            return regex.test(password);
        }
function getpasswordkuchi(password) {
            if (password.length < 8) {
                return 'weak';
            }
            if (password.match(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/)) {
                return 'strong';
            }
            return 'medium';
        }
