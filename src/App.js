
import React from "react";
import Counter from "./components/Counter";
import RandomNumber from "./components/RandomNumber";
import "./App.css";

function App() {
    return (
        <div className="container">

            <h1>React Utility Dashboard</h1>

            <p className="subtitle">
                Dashboard with Counter and Random Number Generator
            </p>

            <div className="dashboard">
                <Counter />
                <RandomNumber />
            </div>

            <footer>
                Made by Ananshia ❤️
            </footer>

        </div>
    );
}

export default App;
