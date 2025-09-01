import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

export const EventSourcing = () => {
  const [messages, setMessages] = useState([]);
  const [value, setValue] = useState("");

  const inputHandler = (e) => {
    return setValue(e.target.value);
  };

  const sendMessage = async () => {
    await axios.post("http://localhost:5001/new-messages", {
      message: value,
      id: Date.now(),
    });
  };

  useEffect(() => {
    subscribe();
  }, []);

  const subscribe = async () => {
    const eventSource = new EventSource("http://localhost:5001/connect"); //create EventSource => this object has methods - listeners: onmessage, onopen, onerror
    eventSource.onmessage = (event) => {
      const message = JSON.parse(event.data);
      setMessages(currentMessages => [...currentMessages, message])
    };
  };

  return (
    <div>
      <h1>Event source</h1>
      <div>
        {messages.map((message) => {
          return <div key={message.id}>{message.message}</div>;
        })}
      </div>
      <label htmlFor="eventSource">Type your message </label>
      <input
        type="text"
        name="eventSource"
        id="eventSource"
        value={value}
        onChange={inputHandler}
      ></input>
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};
