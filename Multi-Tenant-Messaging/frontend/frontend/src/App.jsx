import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import GroupChat from "./pages/GroupChat";
import PrivateRoute from "./components/PrivateRoute";
import Register from "./pages/Register";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>}/>
<Route path="/" element={
  <PrivateRoute>
    <Dashboard/>
  </PrivateRoute>
}/>        <Route path="/group/:groupId" element={<GroupChat/>}/>
      </Routes>
    </BrowserRouter>
  );
}
