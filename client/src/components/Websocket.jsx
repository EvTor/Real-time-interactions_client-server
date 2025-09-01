import { useRef, useState } from "react";

export const Websock = () => {
  const [messages, setMessages] = useState([]);
  const [value, setValue] = useState("");
  const [username, setUsername] = useState("");

  //We should store the websocket => to not disapear during rerender => use hook useRef
  const socket = useRef(); //=> in the current property we create the socket object

  const sendMessage = () => {
    const message = {
      username,
      message: value,
      id: Date.now(),
      event: "message",
    };
    socket.current.send(JSON.stringify(message));
    setValue("");
  };

  //Add states - connected to the server?
  const [connected, setConnected] = useState(false);

  //useEffect(() => {connect()}, []); //=> if we want automatic connect

  const connect = () => {
    socket.current = new WebSocket("ws://localhost:5001"); //!!!! as a protocol we use "ws" - not 'http'! => create ref value with  the socket object
    //=> add listeners
    socket.current.onopen = () => { //=> when connection is open
      setConnected(true);
      const message = {
        //=> send message - for switch case it is event type connection
        event: "connection",
        username,
        id: Date.now(),
      };
      socket.current.send(JSON.stringify(message)); //=> to send message to server - only string
      console.log("Connected to ws");
    };
    socket.current.onmessage = (event) => {
      const message = JSON.parse(event.data);
      setMessages((current) => [...current, message]);
    };
    socket.current.onclose = () => {
      console.log("Socket closed");
    };
    socket.current.onerror = () => {
      console.log("Error");
    };
  };

  if (!connected) {
    return (
      <div>
        <h1>Websocket</h1>
        <div>
          {messages.map((message) => {
            return (
              <div key={message.id}>
                {message.event === "connection" ? (
                  <div>User {message.username} is connected</div>
                ) : (
                  <div>
                    {message.username}: {message.message}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <label htmlFor="name">Your name </label>
        <input
          type="text"
          name="name"
          id="name"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
          }}
        ></input>
        <button onClick={connect}>Enter the chat</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Websocket</h1>
      <div>
        {messages.map((message) => {
          return <div key={message.id}>{message.username}: {message.message}</div>;
        })}
      </div>
      <label htmlFor="websocket">Type your message </label>
      <input
        type="text"
        name="websocket"
        id="websocket"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
        }}
      ></input>
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};
