//const { match } = require("assert");
//const { WebSocket } = require("http");
//const { json } = require("stream/consumers");

//elementos do login
const login = document.querySelector(".login");
const loginForm = document.querySelector(".login__form");
const loginInput = document.querySelector(".login__input");

//elementos do chat
const chat = document.querySelector(".chat");
const chatForm = document.querySelector(".chat__form");
const chatInput = document.querySelector(".chat__input");
const chatmessages = document.querySelector(".chat__messages")



const colors = [
    "cadetblue",
    "chocolate",
    "blue",
    "blueviolet",
    "hotpink",
    "gold"
]

const getRandomColor = () =>{
    const RandomIndex =Math.floor( Math.random() * colors.length)
    return colors[RandomIndex]
}

const scrollScreen =() =>{
    window.scrollTo({
        top: document.body.scrollHeight,
        behavior:"smooth"
        
    })
}

const processMessage = ({data}) =>{ //receber mensagem enviada pelo servidor
   // console.log(JSON.parse(data)) //converter de string para objecto
   const {userId, userName, userColor, content} = JSON.parse(data)

   const message = userId == user.id ?  creteMessageselfElement(content) :   
   creteMessageOtherElement(content,userName,userColor)// para verificar o ID do usuario utilizando operador ternario

    

   chatmessages.appendChild(message)//para aparecer a mensagem na tela
   scrollScreen();//esta funcao foi criada para servir de que quando uma nova mensagem for enviada , ela rola a mensagem para cima
}

const user = {id: "", name: "", color:""}

let Websocket;

const creteMessageselfElement = (content) => {//esta função é para criar a propia mensagem
 const div = document.createElement("div")//para criar div dos usarios que vão estar a conversar
 div.classList.add("message--self")//para criar a div da mensagem do propio usario
 div.innerHTML = content//para pegar o conteudo da  messagem
 return div
}
 
const creteMessageOtherElement = (content,sender,senderColor) => {//esta função é para criar a mensagem da outra pessoa
 const div = document.createElement("div")
 const span = document.createElement("span")
  div.classList.add("message--other")
  span.classList.add("message--sender")
span.style.color = senderColor
  div.appendChild(span)
  span.innerHTML = sender
  div.innerHTML += content
  return div
}

 const handleLogin = (event) => {
    event.preventDefault()

    user.id = crypto.randomUUID()
    user.name = loginInput.value
    user.color = getRandomColor() 

    login.style.display = "none" 
    chat.style.display = "flex"

    Websocket = new WebSocket("ws://localhost:8080")
    //Websocket.onopen = () => (`usuario: ${user.name} entrou no chat!`)
    Websocket.onmessage = processMessage
    
 }

 const sendMessage = (event) =>{ //função para enviar mensagem para o servidor 
event.preventDefault()

const message = {
    userId: user.id,
    userName: user.name,
    userColor: user.color,
    content: chatInput.value
}

Websocket.send(JSON.stringify(message))//para trabalhar com strings,porque a message é um objecto e converter para string
chatInput.value = ""
 }
 loginForm.addEventListener("submit", handleLogin)
 chatForm.addEventListener("submit", sendMessage)