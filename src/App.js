import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("Selecciona un entorno");
  const [env, setEnv] = useState("");
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState("");

  const API_URL = "https://kjcc2gpefg.execute-api.us-east-1.amazonaws.com";

  const callApi = async (type) => {
    setLoading(true);
    setActive(type);

    try {
      const res = await fetch(`${API_URL}/${type}`);
      const data = await res.json();

      setMessage(data.message);
      setEnv(data.environment);
    } catch (error) {
      setMessage("No se pudo conectar con la API");
      setEnv("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="layout">
      <header className="header">
        <h1>API Environments</h1>
      </header>

      <section className="controls">
        <button
          className={`btn dev ${active === "dev" ? "active" : ""}`}
          onClick={() => callApi("dev")}
        >
          DEV
        </button>

        <button
          className={`btn prod ${active === "prod" ? "active" : ""}`}
          onClick={() => callApi("prod")}
        >
          PROD
        </button>
      </section>

      <section className="panel">
        {loading ? (
          <p className="loading">Consultando API...</p>
        ) : (
          <>
            <p className="message">{message}</p>
          
          </>
        )}
      </section>

      <footer className="footer">
        <a href={`${API_URL}/dev`} target="_blank" rel="noreferrer">
          /dev
        </a>
        <a href={`${API_URL}/prod`} target="_blank" rel="noreferrer">
          /prod
        </a>
      </footer>
    </div>
  );
}

export default App;