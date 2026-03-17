
const loginBtn = document.getElementById("loginBtn");
const modal = document.getElementById("authModal");
const closeModal = document.getElementById("closeModal");

loginBtn.onclick = () => modal.style.display = "flex";
closeModal.onclick = () => modal.style.display = "none";

const toggleForm = document.getElementById("toggleForm");
const formTitle = document.getElementById("formTitle");
const emailField = document.getElementById("email");
const submitBtn = document.getElementById("submitBtn");

let isLogin = true;

toggleForm.onclick = () => {
isLogin = !isLogin;

if(isLogin){
formTitle.innerText="Login";
submitBtn.innerText="Login";
emailField.style.display="none";
toggleForm.innerText="Sign Up";
}else{
formTitle.innerText="Sign Up";
submitBtn.innerText="Create Account";
emailField.style.display="block";
toggleForm.innerText="Login";
}
}

submitBtn.onclick = () => {
const user=document.getElementById("username").value;
const pass=document.getElementById("password").value;

if(user===""||pass===""){
alert("Fill all fields");
return;
}

if(isLogin){
alert("Login Successful");
window.location.href="dashboard.html";
}else{
alert("Account Created");
}
}

function openPage(page){
window.location.href=page;
}

const canvas=document.getElementById("matrix");
if(canvas){
const ctx=canvas.getContext("2d");
canvas.height=window.innerHeight;
canvas.width=window.innerWidth;

const letters="01ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const fontSize=14;
const columns=canvas.width/fontSize;
const drops=[];

for(let x=0;x<columns;x++) drops[x]=1;

function draw(){
ctx.fillStyle="rgba(0,0,0,0.05)";
ctx.fillRect(0,0,canvas.width,canvas.height);
ctx.fillStyle="#00ff9f";
ctx.font=fontSize+"px monospace";

for(let i=0;i<drops.length;i++){
const text=letters.charAt(Math.floor(Math.random()*letters.length));
ctx.fillText(text,i*fontSize,drops[i]*fontSize);

if(drops[i]*fontSize>canvas.height && Math.random()>0.975) drops[i]=0;
drops[i]++;
}
}
setInterval(draw,33);
}
