import { useRef, useState } from "react";
export default function Player() {
  const playerName = useRef(); // use case when you just want to read a value
  const [enteredPlayerName, setEnteredPlayerName] = useState(""); // the state is still needed because react component will re-compute when state is changed

  function handleClick() {
    setEnteredPlayerName(playerName.current.value);
  }
  return (
    <section id="player">
      {/* <h2>Welcome {playerName.current.value ?? "unknown entity"}</h2> this won't work because changing in ref doesn't trigger react to re-compute */}
      <h2>Welcome {enteredPlayerName ?? "unknown entity"}</h2>
      <p>
        <input ref={playerName} type="text" />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
