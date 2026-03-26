import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Movies from "./pages/Movies"
import AddMovie from "./pages/AddMovie"
import Navbar from "./components/Navbar"

const App = () => {
    return (
        <>
            <BrowserRouter>
            <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} /> 
                    <Route path="/movies" element={<Movies />} />
                    <Route path="/add-movie" element={<AddMovie />} />
                </Routes>
            </BrowserRouter>


        </>
    )
}

export default App