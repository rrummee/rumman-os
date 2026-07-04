import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Health from "./pages/Health";
import CCNY from "./pages/CCNY";
import Work from "./pages/Work";
import Adventure from "./pages/Adventure";
import USALife from "./pages/USALife";
import Settings from "./pages/Settings";

import { AppProvider } from "./context/AppContext";

import "./App.css";

function App() {

  return (

    <AppProvider>

      <BrowserRouter>

        <Routes>

          <Route

            path="/"

            element={<Home />}

          />

          <Route

            path="/health"

            element={<Health />}

          />

          <Route

            path="/ccny"

            element={<CCNY />}

          />

          <Route

            path="/work"

            element={<Work />}

          />

          <Route

            path="/adventure"

            element={<Adventure />}

          />

          <Route

            path="/usa"

            element={<USALife />}

          />

          <Route

            path="/settings"

            element={<Settings />}

          />

        </Routes>

      </BrowserRouter>

    </AppProvider>

  );

}

export default App;