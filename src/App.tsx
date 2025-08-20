import "./App.css";
import { useRef } from "react";
import Tracker from "./components/tracker/tracker";
import TopBar from "./components/header/top-bar";

function App() {
  const appRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="
      bg-linear-to-b
      from-zinc-100 to-zinc-300
      w-screen h-screen
      flex flex-col
      items-center
      pt-2
      "
      ref={appRef}
    >
      <TopBar />
      <Tracker appRef={appRef} />
    </div>
  );
}

export default App;
