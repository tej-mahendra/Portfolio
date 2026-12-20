import { createRoot } from "react-dom/client";
// Global styles first so component styles (imported by App) can override them.
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/ui.css";
import "./styles/motion.css";
import App from "./App.jsx";

// After a reload no overlay is open, so forget the history entry one left behind.
if (history.state?.overlay) history.replaceState(null, "");

createRoot(document.getElementById("root")).render(<App />);
