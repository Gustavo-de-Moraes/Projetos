const container = document.querySelector('.container');
const cadastrobtn = document.querySelector('.cadastro-btn');
const loginBtn = document.querySelector(".login-btn");

cadastrobtn.addEventListener('click',()=>{
    container.classList.add('active');
})

loginBtn.addEventListener('click',()=>{
    container.classList.remove('active');
})