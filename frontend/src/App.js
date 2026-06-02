import "@/App.css";
import { BrowserRouter, HashRouter, Routes, Route } from "react-router-dom";
import Landing from "@/pages/Landing";
import Admin from "@/pages/Admin";
import { Toaster } from "@/components/ui/sonner";

const STATIC_MODE = process.env.REACT_APP_STATIC_MODE === "true";
const Router = STATIC_MODE ? HashRouter : BrowserRouter;

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Router>
      <Toaster position="top-center" theme="dark" />
    </div>
  );
}

export default App;
