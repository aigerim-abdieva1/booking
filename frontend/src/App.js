// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  return (
    <div style={{ padding: "40px" }}>
      <h2>Booking system</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      /><br /><br />

      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      /><br /><br />

      <input
        type="date"
        value={from}
        onChange={e => setFrom(e.target.value)}
      /><br /><br />

      <input
        type="date"
        value={to}
        onChange={e => setTo(e.target.value)}
      /><br /><br />

      <button>Book</button>
    </div>
  );
}

export default App;
