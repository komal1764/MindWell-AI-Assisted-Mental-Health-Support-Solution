import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./Signup";
import Login from "./Login";
import Profile from "./Profile";
import StressDetection from "./StressDetection";
import HandleStress from "./HandleStress";
import Low from "./Low";
import Medium from "./Medium";
import High from "./High";
import UserChat from "./UserChat";
import TherapistDashboard from "./TherapistDashboard";
import Home from "./Home";
import Panic from "./Panic";
import Location from "./Location"
import Verify from "./Verify"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} /> 
        <Route path="/verify" element={<Verify />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/home" element={<Home />} />
        <Route path="/stress" element={<StressDetection />} />
        <Route path="/handlestress" element={<HandleStress />} />
        <Route path="/low" element={<Low />} />
        <Route path="/medium" element={<Medium />} />
        <Route path="/high" element={<High />} />
        <Route path="/chat" element={<UserChat />} />
        <Route path="/therapist" element={<TherapistDashboard />} />
        <Route path="/panic" element={<Panic/>} />
        <Route path="/location" element={<Location/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
