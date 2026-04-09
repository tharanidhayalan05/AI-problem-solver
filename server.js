const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/solve", (req, res) => {
    const { question, subject } = req.body;

    let answer;
    const q = question.toLowerCase();

    // 🟢 MATH
    if (subject === "math") {
        try {
            if (/^[0-9+\-*/(). ]+$/.test(q)) {
                answer = "Answer: " + eval(q);
            }
            else if (q.includes("square")) {
                const n = parseInt(q.match(/\d+/));
                answer = "Square = " + (n*n);
            }
            else if (q.includes("cube")) {
                const n = parseInt(q.match(/\d+/));
                answer = "Cube = " + (n*n*n);
            }
            else if (q.includes("table")) {
                const n = parseInt(q.match(/\d+/));
                let t = "";
                for(let i=1;i<=10;i++){
                    t += `${n} x ${i} = ${n*i}\n`;
                }
                answer = t;
            }
            else if (q.includes("even or odd")) {
                const n = parseInt(q.match(/\d+/));
                answer = n % 2 === 0 ? "Even number" : "Odd number";
            }
            else {
                answer = "Try: 5+2, square, cube, table, even/odd";
            }
        } catch {
            answer = "Invalid math question";
        }
    }

    // 🟢 PHYSICS
    else if (subject === "physics") {
        if (q.includes("force formula")) answer = "F = m × a";
        else if (q.includes("speed formula")) answer = "Speed = distance/time";
        else if (q.includes("velocity formula")) answer = "Velocity = displacement/time";
        else if (q.includes("acceleration formula")) answer = "a = change in velocity/time";
        else if (q.includes("kinetic energy formula")) answer = "KE = 1/2 mv²";
        else if (q.includes("potential energy formula")) answer = "PE = mgh";
        else if (q.includes("power formula")) answer = "Power = work/time";
        else answer = "Try: force, speed, velocity, energy";
    }

    // 🟢 CHEMISTRY
    else if (subject === "chemistry") {
        if (q.includes("water formula")) answer = "H2O";
        else if (q.includes("salt formula")) answer = "NaCl";
        else if (q.includes("carbon dioxide formula")) answer = "CO2";
        else if (q.includes("oxygen formula")) answer = "O2";
        else if (q.includes("hydrogen formula")) answer = "H2";
        else if (q.includes("acid")) answer = "Acids release H+ ions";
        else if (q.includes("base")) answer = "Bases release OH- ions";
        else if (q.includes("ph scale")) answer = "pH scale: 0–14";
        else answer = "Try: H2O, CO2, acid, base, pH";
    }

    // 🟢 ENGLISH
    else if (subject === "english") {
        if (q.includes("synonym of happy")) answer = "Joyful";
        else if (q.includes("synonym of fast")) answer = "Quick";
        else if (q.includes("antonym of good")) answer = "Bad";
        else if (q.includes("antonym of big")) answer = "Small";
        else if (q.includes("noun")) answer = "Noun is a naming word";
        else if (q.includes("verb")) answer = "Verb is an action word";
        else if (q.includes("tense")) answer = "Tense shows time (past, present, future)";
        else if (q.includes("sentence")) answer = "A sentence is a group of words with meaning";
        else answer = "Try: synonym, antonym, noun, verb";
    }

    // 🟡 DEFAULT (if no subject selected)
    else {
        answer = "Please select a subject";
    }

    res.json({ answer });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});