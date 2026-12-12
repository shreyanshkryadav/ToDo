
import { useState } from "react";

function TodoInput(props) {

    const [inputText, setInputText] = useState("");

    // Function to handle Enter key press
    const handleEnterPress = (e) => {

        if (e.key === "Enter") {

            if (inputText.trim() !== "") {
                props.addList(inputText);
                setInputText("");
            }

        }
    };

    return (
        <div className="input-container">

            <input
                type="text"
                className="input-box-todo"
                placeholder="Enter your task..."
                value={inputText}

                onChange={e => {
                    setInputText(e.target.value);
                }}

                onKeyDown={handleEnterPress}
            />

            <button
                className="add-btn"
                type="button"
                aria-label="Add todo"
                onClick={() => {
                    if (inputText.trim() !== "") {
                        props.addList(inputText);
                        setInputText("");
                    }
                }}
            >
                +
            </button>

        </div>
    );
}

export default TodoInput;
