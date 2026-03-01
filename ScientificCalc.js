const input = document.querySelector(".user-input");
const resultDisplay = document.querySelector(".result");
const container = document.querySelector(".container");
const scientificPanel = document.getElementById("scientific-panel");

// --- TOGGLE SCIENTIFIC PANEL ---
document.getElementById("scin-toggle").addEventListener("click", () => {
    scientificPanel.classList.toggle("active");
    const rightArrow = document.getElementById("right-arrow");
    const leftArrow = document.getElementById("left-arrow");
    
    if(scientificPanel.classList.contains("active")) {
        rightArrow.style.display = "none";
        leftArrow.style.display = "block";
    } else {
        rightArrow.style.display = "block";
        leftArrow.style.display = "none";
    }
});

// --- THEME TOGGLE ---
document.getElementById("light-mode-btn").onclick = () => {
    container.classList.add("light");
    document.getElementById("light-mode-btn").style.display = "none";
    document.getElementById("dark-mode-btn").style.display = "block";
};
document.getElementById("dark-mode-btn").onclick = () => {
    container.classList.remove("light");
    document.getElementById("light-mode-btn").style.display = "block";
    document.getElementById("dark-mode-btn").style.display = "none";
};

// --- CORE CALCULATOR LOGIC ---

// 1. Handle Numbers and basic Operators
document.querySelectorAll(".btn, .btn-opr").forEach(button => {
    button.addEventListener("click", () => {
        const val = button.getAttribute("data-val");
        if (val) input.value += val;
    });
});

// 2. All Clear (AC)
document.getElementById("all-clear-btn").onclick = () => {
    input.value = "";
    resultDisplay.innerHTML = "0";
};

// 3. Single Clear (Delete)
document.getElementById("delete-btn").onclick = () => {
    input.value = input.value.slice(0, -1);
};

// 4. Equal Button (Calculation)
document.querySelector(".btn-eql").onclick = () => {
    try {
        // Evaluate the string. eval() handles order of operations automatically.
        let calculation = eval(input.value);
        resultDisplay.innerHTML = calculation;
    } catch (e) {
        resultDisplay.innerHTML = "Error";
    }
};

// 5. Scientific Functions
document.querySelectorAll(".scific-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const func = btn.getAttribute("data-func");
        const val = btn.getAttribute("data-val");

        if (val) {
            input.value += val; // for x^y which is ** in JS
        } else {
            // Apply functions immediately to the current input
            let currentVal = parseFloat(input.value) || 0;
            let res = 0;
            switch (func) {
                case "sin": res = Math.sin(currentVal); break;
                case "cos": res = Math.cos(currentVal); break;
                case "tan": res = Math.tan(currentVal); break;
                case "log": res = Math.log10(currentVal); break;
                case "sqrt": res = Math.sqrt(currentVal); break;
                case "pi": input.value += Math.PI.toFixed(4); return;
                case "e": input.value += Math.E.toFixed(4); return;
                case "fact": 
                    res = (function f(n){return n<2?1:n*f(n-1)})(currentVal); 
                    break;
            }
            resultDisplay.innerHTML = res;
            input.value = res;
        }
    });
});