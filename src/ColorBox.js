import { useState } from "react";

function ColorBox() {
    const colors = ["lavender", "lightgray", "skyblue", "lightgreen", "pink", "gold"];
    const [index, setIndex] = useState(0);

    function changeColor() {
        // Move to next color
        setIndex((prevIndex) => (prevIndex + 1) % colors.length);
    }

    const currentColor = colors[index];

    return (
        <div style={{ textAlign: "center" }}>
            <div
                style={{
                    width: "200px",
                    height: "200px",
                    margin: "20px auto",
                    borderRadius: "10px",
                    backgroundColor: currentColor,
                    transition: "0.3s",
                }}
            ></div>
            <div>
                <button onClick={changeColor}>Next Color</button>
                <button onClick={() => setIndex(0)} style={{ marginLeft: "10px" }}>
                    Reset
                </button>

                <button onClick={() => setIndex(Math.floor(Math.random() * colors.length))}
                    style={{ marginLeft: "10px" }}
                >
                    Random

                </button>

                <p>Current Color: <strong>{currentColor}</strong></p>
            </div>
        </div>
            );
}

            export default ColorBox;


// end code 