import Login from "./pages/Login";
import Usuarios from "./pages/Usuarios";

function App() {
  const token = localStorage.getItem("token");

  return token ? <Usuarios /> : <Login />;
}

export default App;