import { BrowserRouter, Route, Routes } from "react-router-dom"
import LandingPage from "./pages/LandingPage"
import GetStartedPage from "./pages/GetStartedPage"

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/*" element={<LandingPage />} />
                <Route path="/get-started" element={<GetStartedPage />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App