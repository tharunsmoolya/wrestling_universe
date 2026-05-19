import { Routes, Route } from "react-router-dom";
import DashboardLayout from "./components/layout/DashboardLayout";
import WrestlersPage from "./pages/WrestlersPage";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <DashboardLayout>
            <WrestlersPage />
          </DashboardLayout>
        }
      />
    </Routes>
  );
}

export default App;
