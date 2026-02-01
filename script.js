let count = 0;

const value = document.getElementById("value");
const error = document.getElementById("error");
const clearBtn = document.getElementById("clearBtn");

const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");

function updateUI() {
    value.innerHTML = count;

    if (count === 0) {
        clearBtn.style.display = "none";
    } else if (count > 1) {
        clearBtn.style.display = "inline-block";
    }
}

incrementBtn.addEventListener("click", () => {
    count++;
    error.style.display = "none";
    updateUI();
});

decrementBtn.addEventListener("click", () => {
    if (count === 0) {
        error.style.display = "block";
        return;
    }
    count--;
    error.style.display = "none";
    updateUI();
});

clearBtn.addEventListener("click", () => {
    count = 0;
    error.style.display = "none";
    updateUI();
});
