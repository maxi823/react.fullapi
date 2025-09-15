// src/app.jsx
import { useState } from "react";
import Login from "./Login.jsx";
import Home from "./Home.jsx";

function App() {
  const [isLogged, setIsLogged] = useState(false);

  return (
    <div>
      {isLogged ? <Home /> : <Login onLoginSuccess={() => setIsLogged(true)} />}
    </div>
  );
}

export default App;