import React from "react";
import ReactDOM from "react-dom/client";


function App() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-600">
        Hello React + Laravel + Vite 🚀
      </h1>
      <Example />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
