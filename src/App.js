import React from "react";
import GreetingCardInline from "./component/GreetingCardInline";
import {BrowserRouter as Router, Routes, Route, Link} from "react-router-dom";
import {ThemeProvider} from "./context/ThemeContext";
import HomePage from "./pages/HomePage";
import Pokemon from "./pages/Pokemon";

function ApppContent() {
    const name = 'Farah'
    return (
        <div>
            <GreetingCardInline nama={name} posisi="Developer FrontEnd"/>
            <GreetingCardInline nama="Dimas" posisi="Implementation"/>
            <Link to="/home">Pergi ke home</Link>
            <Link to="/pokemon">Pergi ke pokemon</Link>
        </div>
    );
}

function App() {
    return (
        <ThemeProvider>
            <Router>
                <Routes>
                    <Route path="/" element={<ApppContent/>}/>
                    <Route path="/home" element={<HomePage/>}/>
                    <Route path="/pokemon" element={<Pokemon/>}/>
                </Routes>
            </Router>
        </ThemeProvider>
    );
}

export default App;
