import WebSocket, { WebSocketServer } from "ws";

//Create Websocket server
const wss = new WebSocketServer(
  {
    port: 5001,
  },
  () => {
    console.log("Webscocket server started on port 5001");
  }
);
//Subscribe to the event connection => when clients connect to server the event is executed
wss.on("connection", function connection(ws) {
  //to create private rooms for users => the id to the current ws can be added at the moment of connection => add as a parameter to broadcast function and check based on id
  //=> callback takes as a parameter a websocket = 1 specific connection
  ws.on("message", function (message) {
    // => we imidiatelly add event listener 'message' and add callback => if a message is send this callback is executed
    message = JSON.parse(message); //=> messages are strings => parse
    switch (message.event) {
      case "message":
        broadcastMessage(message); //we call this finction to send the message to all users otherwise only one user will get the message
        break;
      case "connection":
        broadcastMessage(message);
        break;
    } //=> the switch case construction which will be executed based on event what we send in message
  });
});

//message definition - all parameters what we want
const message = {
  event: "message/connection",
  id: 111,
  date: "01.01.2025",
  username: "Author",
  message: "Good",
};

//Function to send message to all connected users = wss.clients and every client is a websocket
const broadcastMessage = (message) => {
  wss.clients.forEach((client) => {
    client.send(JSON.stringify(message));
  });
};
