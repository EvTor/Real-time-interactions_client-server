import { useState } from "react";
import "./App.css";
import { LongPulling } from "./components/LongPulling";
import { EventSourcing } from "./components/EventSourcing";
import { Websock } from "./components/Websocket";

function App() {

  return (
    <>
      <Websock />
    </>
  );
}

export default App;
