const {WebSocketServer} = require("ws")
const dotenv = require("dotenv")
dotenv.config()
const  wss  =  new  WebSocketServer ( { port : process.env.PORT || 8080 }) 

wss.on ("connection",(ws)=> {
   
  ws.on("error",console.error)
  //ws.send("Mensagem enviada pelo servidor!")//envia mensagem para pessoa que acabou de se conectar
  ws.on("message",(data)=>{

  wss.clients.forEach((client) => client.send(data.toString()))//reenviar toda mensagem para toda gente conectada ao chat

  })
console.log("client connected")
})
