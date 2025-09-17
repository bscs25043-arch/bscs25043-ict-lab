
function available(){
    alert("Available")
}
window.onload=function(){
    if(document.getElementById("websitebody")){
        this.alert("Hello! Welcome to my Website")
    }
}

document.getElementById("date").innerHTML=new Date().getFullYear();
function getstoke (id){
    let check= document.getElementById(id).textContent;
    if (check. includes('Yes'))
    {
        alert ("Item is in stock");
    }
    else{
         alert("item is out of stock")
    }
}
document.getElementById('emailForm').addEventListener('submit', function(event) {
    event.preventDefault(); 

    const emailInput = document.getElementById('email');
    const errorMessage = document.getElementById('errorMessage');
    const email = emailInput.value;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailRegex.test(email)) {
        errorMessage.textContent = 'it is a valid e-mail'; 
        alert('Valid email address!');
        
    } else {
        errorMessage.textContent = 'Please enter a valid email address.';
    }
});
ocument.getElementById('sendButton').addEventListener('click', sendMessage);
document.getElementById('chatInput').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    sendMessage();
  }
});

function sendMessage() {
  const input = document.getElementById('chatInput');
  const message = input.value.trim();

  if (message === '') return;

  const chatDisplay = document.getElementById('chatDisplay');

  const messageDiv = document.createElement('div');
  messageDiv.classList.add('message');
  messageDiv.textContent = message;

  chatDisplay.appendChild(messageDiv);
  chatDisplay.scrollTop = chatDisplay.scrollHeight;

  input.value = '';
}
document.getElementById('sendButton').addEventListener('click', sendMessage);
document.getElementById('chatInput').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    sendMessage();
  }
});

let input = document.getElementById("user-input").value.toLowerCase();
let chatLog = document.getElementById("chat-log");
let userMsg = document.createElement("p");
userMsg.textContent = "You: " + input;
chatLog.appendChild(userMsg);