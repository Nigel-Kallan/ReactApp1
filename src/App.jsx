import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState([]);

  // Timer logic
  useEffect(() => {
    let interval = null;

    if (isRunning) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const startSession = () => {
    if (!task) {
      alert("Enter a task name!");
      return;
    }
    setTime(0);
    setIsRunning(true);
  };

  const stopSession = () => {
    setIsRunning(false);

    const newSession = {
      task,
      duration: time,
    };

    setSessions([...sessions, newSession]);
    setTask("");
    setTime(0);
  };

  return (
    <div className="App">
      <h1>Focus Tracker</h1>

      <input
        type="text"
        placeholder="Enter task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <div className="buttons">
        <button onClick={startSession}>Start</button>
        <button onClick={stopSession}>Stop</button>
      </div>

      <h2>Timer: {time}s</h2>

      <h3>Completed Sessions</h3>
      <ul>
        {sessions.map((s, index) => (
          <li key={index}>
            {s.task} - {s.duration}s
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;