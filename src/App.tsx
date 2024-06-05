import "./index.scss";

import { Route, Routes } from "react-router-dom";
import Home from "./screens/home/main";
import ClientLayout from "./layouts/clientLayout/clientLayout";
import DashboardLayout from "./layouts/dashboardLayout/dashboardLayout";

function App() {
  return (
    <Routes>
      <Route element={<ClientLayout />}>
        <Route path="/" element={<Home />} />
      </Route>



      <Route element={<DashboardLayout />}>
      <Route path="/home" element={<Home />} />

      </Route>

    </Routes>
  );
}

export default App;
