import { BrowserRouter, Routes, Route } from "react-router-dom";

import SignIn from "./pages/SignIn";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Registration from "./pages/Registration";
import Event from "./pages/Event";
import Webinar from "./pages/Webinar";
import CustomizeDesign from "./pages/CustomizeDesign";
import GeneratedForm from "./pages/GeneratedForm";
import "./styles/generatedForm.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignIn />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/event" element={<Event />} />
        <Route path="/webinar" element={<Webinar />} />
        <Route  path="/customize-design"  element={<CustomizeDesign />}/>
        <Route path="/generated-form" element={<GeneratedForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;