import "./index.scss";

import { Route, Routes } from "react-router-dom";
import Home from "./screens/home/main";
import ClientLayout from "./layouts/clientLayout/clientLayout";
import DashboardLayout from "./layouts/dashboardLayout/dashboardLayout";
import BioData from "./screens/bioData/main";
import WorkHistory from "./screens/workHistory/main";
import Institute from "./screens/institute/main";


function App() {
  return (
    <Routes>
      <Route element={<ClientLayout />}>
        <Route path="/" element={<Home />} />
      </Route>



      <Route element={<DashboardLayout />}>
      <Route path="/bio-data" element={<BioData />} />
      <Route path="/work-history" element={<WorkHistory />} />
      <Route path="/institute" element={<Institute />} />

      </Route>

    </Routes>
  );
}

export default App;
