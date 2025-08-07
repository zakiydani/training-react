import React from "react";
import {Link} from "react-router-dom";

function HomePage() {
    const name = 'Alex'
    return (
        <>
            <h2>Selamat datang di halaman Home, {name}
            </h2>
            <Link to="/">Pergi ke home</Link>
        </>)
        ;
}

export default HomePage;
