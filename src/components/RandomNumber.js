
import React, { useState } from "react";

function RandomNumber() {

    const [number, setNumber] = useState(null);

    function generateNumber() {
        const randomNumber = Math.floor(Math.random() * 100) + 1;
        setNumber(randomNumber);
    }

    return (
        <div className="card">

            <div className="card-icon">🎲</div>

            <h2>Random Number Generator</h2>

            <p className="description">
                Generate a number between 1 and 100
            </p>

            <div className="number-display random-display">

                {number === null ? (
                    <p className="empty-message">
                        No number generated yet
                    </p>
                ) : (
                    number
                )}

            </div>

            <button className="generate" onClick={generateNumber}>
                Generate Random Number
            </button>

        </div>
    );
}

export default RandomNumber;
