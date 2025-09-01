import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

export const LongPulling = () => {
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
    try {
      const { data } = await axios.get("http://localhost:5001/get-messages");
      setMessages((current) => [...current, data]);
      await subscribe();
    } catch (error) {
      setTimeout(() => {
        subscribe();
      }, 500);
    }
  };

  return (
    <div>
      <h1>Long Pulling</h1>
      <div>
        {messages.map((message) => {
          return <div key={message.id}>{message.message}</div>;
        })}
      </div>
      <label htmlFor="longPulling">Type your message</label>
      <input
        type="text"
        name="longPulling"
        id="longPulling"
        value={value}
        onChange={inputHandler}
      ></input>
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};
