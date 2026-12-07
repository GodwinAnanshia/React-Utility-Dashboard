
import React, { useState } from "react";

function Counter() {

    const [count, setCount] = useState(0);

    function increment() {
        setCount(count + 1);
    }

    function decrement() {
        if (count > 0) {
            setCount(count - 1);
        }
    }

    function reset() {
        setCount(0);
    }

    return (
        <div className="card">

            <div className="card-icon">🔢</div>

            <h2>Counter</h2>

            <p className="description">
                Increase or decrease your number
            </p>

            <div className="number-display">
                {count}
            </div>

            <div className="button-group">

                <button className="increment" onClick={increment}>
                    + Increment
                </button>

                <button className="decrement" onClick={decrement}>
                    - Decrement
                </button>

            </div>

            <button className="reset" onClick={reset}>
                Reset
            </button>

            {count === 0 && (
                <p className="message">
                    Minimum limit reached
                </p>
            )}

        </div>
    );
}

export default Counter;
