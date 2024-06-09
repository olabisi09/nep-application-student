import "./index.scss";

import { Route, Routes } from "react-router-dom";
import Home from "./screens/home/main";
import ClientLayout from "./layouts/clientLayout/clientLayout";
import DashboardLayout from "./layouts/dashboardLayout/dashboardLayout";
import BioData from "./screens/bioData/main";
import CourseDetails from "./screens/courseDetails/main";

function App() {
  return (
    <Routes>
      <Route element={<ClientLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/course-details" element={<CourseDetails />} />
      </Route>

      <Route element={<DashboardLayout />}>
        <Route path="/bio-data" element={<BioData />} />
      </Route>
    </Routes>
  );
}

export default App;
