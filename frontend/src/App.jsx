import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import VendorProfile from "./pages/VendorProfile";
import Inquiries from "./pages/Inquiries";

import MainLayout from "./layouts/MainLayout";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Login />} />

                <Route element={<MainLayout />}>

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/vendor"
                        element={<VendorProfile />}
                    />

                    <Route
                        path="/inquiries"
                        element={<Inquiries />}
                    />

                </Route>

            </Routes>

        </BrowserRouter>

    );

}

export default App;