import express from "express";
import cors from "cors";
import events from "events";

const PORT = 5001;
//Server start
const app = express();
const serverStart = () => {
  try {
    app.listen(PORT, () => {
      console.log(`App is listening on port: ${PORT}`);
    });
  } catch (error) {
    console.error("Error dirung starting the server");
    console.log(error);
  }
};
serverStart();

// Configure CORS
app.use(cors());

// json parser
app.use(express.json());

//Creating emmiter to work with events => to register, subscribe and execute events
const emitter = new events.EventEmitter();

//GET to get messages
app.get("/connect", (req, res) => {
  //Add Headers using function writeHead
  res.writeHead(200, {
    "Connection": "keep-alive",
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
  });
  //Using emitter subscribe to the event but in this case using .on => which will work unlimited times
  emitter.on('newMessage', (message)=>{res.write(`data: ${JSON.stringify(message)} \n\n`)}) //write function to send stream => use the sample with data: and \n\n
});

//POST to crate new message
app.post("/new-messages", (req, res) => {
  const message = req.body; //take the message from the request body
  console.log(message);
  emitter.emit("newMessage", message); // using function "emit" we call the event => if some user in chat sends a message => we call the event => every chat paricipant get the answer - in GET response
  res.status(200);
});
