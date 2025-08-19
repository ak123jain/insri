 import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "../layouts/Layout";

// Pages
import Dashboard from "../pages/Dashboard";
 
function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout is always rendered */}
        <Route path="/" element={<Layout />}>
          {/* Default page */}
          <Route index element={<Dashboard />} />
           
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
