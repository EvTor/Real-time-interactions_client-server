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
app.get("/get-messages", (req, res) => {
  emitter.once("newMessage", (message) => { // using function "once" (will be executed only once) register the event with name "newMessage" 
    res.json(message);
  }); //=> user sends GET request, but we do not send the response => we subscribe user to the event
});

//POST to crate new message
app.post("/new-messages", (req, res) => {
  const message = req.body; //take the message from the request body
  console.log(message)
  emitter.emit("newMessage", message); // using function "emit" we call the event => if some user in chat sends a message => we call the event => every chat paricipant get the answer - in GET response
  res.status(200);
});
