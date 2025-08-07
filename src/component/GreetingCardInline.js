import React, {useContext, useEffect} from "react";
import {Card, Button} from "antd";
import {ThemeContext} from "../context/ThemeContext";
import "./GreetingCard.css";

function GreetingCardInline(props) {
    const {theme, toggleTheme} = useContext(ThemeContext);

    const isDark = theme === "dark";

    useEffect(() => {
        const interval = setInterval(() => {
            toggleTheme();
        }, 5000);
        return () => clearInterval(interval);
    });

    return (
        <Card
            style={{
                margin: 10,
                backgroundColor: isDark ? "#333" : "#fff",
                color: isDark ? "#fff" : "#000",
            }}
        >
            <h3>Halo, {props.nama} 👋</h3>
            <p>
                Selamat bergabung sebagai <strong>{props.posisi}</strong> di DataOn!
            </p>
            <Button onClick={toggleTheme}>
                Ganti ke {isDark ? "Light" : "Dark"} Mode
            </Button>
        </Card>
    );
}

export default GreetingCardInline;
