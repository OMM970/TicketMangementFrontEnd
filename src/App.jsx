import { BrowserRouter, Routes, Route } from "react-router-dom";
import SearchFlights from "./pages/SearchFlights";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<SearchFlights />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;