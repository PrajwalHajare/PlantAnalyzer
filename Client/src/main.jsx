import { CssBaseline, ThemeProvider } from "@mui/material";
import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import 'react-toastify/dist/ReactToastify.css';
import App from "./App";
import store from "./store";
import { darkTheme, lightTheme } from "./theme";
const Root = () => {
  const [mode, setMode] = useState("light");

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeProvider theme={mode === "light" ? lightTheme : darkTheme}>
      <CssBaseline /> 
      
     <Provider store={store}>
       <App toggleTheme={toggleTheme} mode={mode} />
     </Provider>
    </ThemeProvider>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<Root />);
