/* ==========================================
   MY DIGITAL SKILLS LEARNING HUB
   INTERACTIVE QUIZ SYSTEM
   10 QUESTION ROUND + NO REPEAT + RESUME
========================================== */

(function () {
    "use strict";

    const ROUND_SIZE = 10;

    const STATE_KEY = "skQuizState";
    const ACTION_KEY = "skQuizAction";

    let selectedCategory = "";
    let remainingQuestions = [];
    let currentRound = [];
    let currentIndex = 0;
    let score = 0;
    let answers = [];
    let roundNumber = 1;

    const quizBox = document.querySelector("#quiz .content-card");

    if (!quizBox) {
        console.error("Quiz section not found!");
        return;
    }

    const categoryNames = {
        html: "HTML",
        css: "CSS",
        javascript: "JavaScript",
        computer: "Computer Basics",
        engineering: "Engineering Technology",
        electronics: "Electronics",
        python: "Python Programming",
        c_programming: "C Programming",
        mechanical: "Mechanical Engineering",
        mechatronics: "Mechatronics Engineering",
        interview_preparation: "Interview Preparation",
        industrial_automation: "Industrial Automation & PLC-SCADA",
        robotics: "Robotics Engineering",
        ai_ml: "AI & Machine Learning",
        embedded_iot: "Embedded Systems & IoT",
        power_electronics: "Power Electronics & Motor Drives",
        control_systems: "Control Systems Engineering",
        signals_systems: "Signals and Systems",
        industrial_instrumentation: "Industrial Instrumentation & Process Control",
        cad_cam_manufacturing: "CAD, CAM & Manufacturing Technology",
        drone_uav: "Drone & UAV Technology",
        engineering_math: "Engineering Mathematics",
        english: "English Language & Communication Skills"
    };

    // SHUFFLE QUESTION BANK
    function shuffle(array) {
        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }

        return result;
    }

    // HTML SECURITY
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];
        });
    }

    // SAVE QUIZ PROGRESS
    function saveQuizState() {
        const state = {
            selectedCategory: selectedCategory,
            remainingQuestions: remainingQuestions,
            roundNumber: roundNumber
        };

        sessionStorage.setItem(
            STATE_KEY,
            JSON.stringify(state)
        );
    }

    // LOAD SAVED QUIZ PROGRESS
    function loadQuizState() {
        try {
            const saved = sessionStorage.getItem(STATE_KEY);

            if (!saved) return null;

            return JSON.parse(saved);
        } catch (error) {
            console.error("Unable to load quiz state:", error);
            return null;
        }
    }

    // START SCREEN
    function showStartScreen() {

        quizBox.innerHTML = `
            <h3>Topic-wise Interview Practice</h3>

            <p>Select a category to begin your practice.</p>

            <label for="student-name">Student Name:</label>

            <input
                type="text"
                id="student-name"
                placeholder="Enter your full name"
                maxlength="50"
                autocomplete="name"
            >

            <label for="quiz-topic">Select Category:</label>

            <select id="quiz-topic">
                <option value="html">HTML</option>
                <option value="css">CSS</option>
                <option value="javascript">JavaScript</option>
                <option value="computer">Computer Basics</option>
                <option value="engineering">Engineering Technology</option>
                <option value="electronics">Electronics</option>
                <option value="python">Python Programming</option>
                <option value="c_programming">C Programming</option>
                <option value="mechanical">Mechanical Engineering</option>
                <option value="mechatronics">Mechatronics Engineering</option>
                <option value="interview_preparation">Interview Preparation</option>
                <option value="industrial_automation">Industrial Automation & PLC-SCADA</option>
                <option value="robotics">Robotics Engineering</option>
                <option value="ai_ml">AI & Machine Learning</option>
                <option value="embedded_iot">Embedded Systems & IoT</option>
                <option value="power_electronics">Power Electronics & Motor Drives</option>
                <option value="control_systems">Control Systems Engineering</option>
                <option value="signals_systems">Signals and Systems</option>
                <option value="industrial_instrumentation">Industrial Instrumentation & Process Control</option>
                <option value="cad_cam_manufacturing">CAD, CAM & Manufacturing Technology</option>
                <option value="drone_uav">Drone & UAV Technology</option>
                <option value="engineering_math">Engineering Mathematics</option>
                <option value="english">English Language & Communication Skills</option>
            </select>

            <p id="quiz-bank-status"></p>

            <button
                type="button"
                class="primary-button"
                id="start-quiz">
                Start Quiz
            </button>
        `;

        const select = document.getElementById("quiz-topic");
        const status = document.getElementById("quiz-bank-status");
        const nameInput = document.getElementById("student-name");

        nameInput.value =
            sessionStorage.getItem("skStudentName") || "";

        function updateStatus() {
            const bank =
                window.quizQuestionBank?.[select.value] || [];

            status.textContent =
                bank.length + " questions available in this category.";
        }

        select.addEventListener("change", updateStatus);

        updateStatus();

        document.getElementById("start-quiz")
            .addEventListener("click", function () {

                const studentName = nameInput.value.trim();

                if (!studentName) {
                    alert("Please enter your name before starting the quiz.");
                    return;
                }

                sessionStorage.setItem(
                    "skStudentName",
                    studentName
                );

                sessionStorage.removeItem("skQuizResult");
                sessionStorage.removeItem(STATE_KEY);

                startCategory(select.value);
            });
    }

    // START A CATEGORY FROM THE BEGINNING
    function startCategory(category) {

        const bank =
            window.quizQuestionBank?.[category] || [];

        if (bank.length === 0) {
            alert("Question bank is not available yet.");
            return;
        }

        selectedCategory = category;

        // Shuffle once at the beginning.
        // Questions are removed from this array as rounds begin.
        remainingQuestions = shuffle(bank);

        roundNumber = 1;

        sessionStorage.removeItem("skQuizResult");

        startNextRound();
    }

    // START NEXT ROUND
    function startNextRound() {

        if (remainingQuestions.length === 0) {
            alert("All questions in this category have been completed.");
            return;
        }

        // Takes up to 10 questions.
        // If fewer than 10 remain, all remaining questions are used.
        currentRound = remainingQuestions.splice(0, ROUND_SIZE);

        currentIndex = 0;
        score = 0;
        answers = [];

        saveQuizState();

        showQuestion();
    }

    // DISPLAY QUESTION
    function showQuestion() {

        const item = currentRound[currentIndex];

        quizBox.innerHTML = `
            <p>
                <strong>${escapeHTML(categoryNames[selectedCategory])}</strong>
                | Round ${roundNumber}
            </p>

            <p>
                Question ${currentIndex + 1}
                of ${currentRound.length}
            </p>

            <p>
                Topic: ${escapeHTML(item.topic || "General")}
            </p>

            <h3>${escapeHTML(item.question)}</h3>

            <div id="quiz-options" class="quiz-options-list">

                ${item.options.map((option, index) => `
                    <button
                        type="button"
                        class="primary-button quiz-option"
                        data-index="${index}">

                        <span class="option-label">
                            ${String.fromCharCode(65 + index)}.
                        </span>

                        <span class="option-text">
                            ${escapeHTML(option)}
                        </span>

                    </button>
                `).join("")}

            </div>

            <p id="quiz-feedback"></p>

            <button
                type="button"
                class="primary-button"
                id="next-question"
                disabled>
                Next Question
            </button>
        `;

        document.querySelectorAll(".quiz-option")
            .forEach(button => {

                button.addEventListener("click", function () {

                    if (answers[currentIndex]) return;

                    const selected = Number(this.dataset.index);

                    const correct = selected === item.answer;

                    if (correct) {
                        score++;
                    }

                    answers[currentIndex] = {
                        question: item.question,
                        topic: item.topic || "General",
                        selected: selected,
                        correctAnswer: item.answer,
                        isCorrect: correct,
                        options: item.options,
                        explanation:
                            item.explanation ||
                            "Explanation not available."
                    };

                    document.querySelectorAll(".quiz-option")
                        .forEach(option => {
                            option.disabled = true;
                        });

                    const feedback =
                        document.getElementById("quiz-feedback");

                    feedback.textContent =
                        (correct
                            ? "Correct! Well done."
                            : "Incorrect! Correct answer: " +
                              item.options[item.answer]) +
                        " | Explanation: " +
                        (item.explanation ||
                         "Explanation not available.");

                    document.getElementById("next-question")
                        .disabled = false;
                });
            });

        document.getElementById("next-question")
            .addEventListener("click", function () {

                currentIndex++;

                if (currentIndex < currentRound.length) {
                    showQuestion();
                } else {
                    showResult();
                }
            });
    }

    // DISPLAY RESULT
    function showResult() {

        const total = currentRound.length;

        const percentage =
            total > 0
                ? Math.round((score / total) * 100)
                : 0;

        const topicResults = {};

        answers.forEach(answer => {

            const topic = answer.topic || "General";

            if (!topicResults[topic]) {
                topicResults[topic] = {
                    total: 0,
                    correct: 0
                };
            }

            topicResults[topic].total++;

            if (answer.isCorrect) {
                topicResults[topic].correct++;
            }
        });

        // SAVE REMAINING QUESTIONS AND CURRENT ROUND
        saveQuizState();

        // SAVE RESULT FOR RESULT PAGE
        const quizResultData = {
            score: score,
            total: total,
            percentage: percentage,
            category: categoryNames[selectedCategory],
            selectedCategory: selectedCategory,
            roundNumber: roundNumber,
            remainingQuestions: remainingQuestions.length,
            topicResults: topicResults,
            answers: answers
        };

        sessionStorage.setItem(
            "skQuizResult",
            JSON.stringify(quizResultData)
        );

        // OPEN DEDICATED RESULT PAGE
        window.location.href = "quiz-result.html";
    }

    // RESTORE QUIZ AFTER RETURNING FROM RESULT PAGE
    function restoreQuiz(action) {

        const savedState = loadQuizState();

        if (!savedState || !savedState.selectedCategory) {
            showStartScreen();
            return;
        }

        selectedCategory = savedState.selectedCategory;

        remainingQuestions =
            Array.isArray(savedState.remainingQuestions)
                ? savedState.remainingQuestions
                : [];

        roundNumber = Number(savedState.roundNumber) || 1;

        // NEXT ROUND
        if (action === "next") {

            if (remainingQuestions.length === 0) {
                alert("All questions in this category have been completed.");
                showStartScreen();
                return;
            }

            roundNumber++;

            startNextRound();
            return;
        }

        // START FRESH PRACTICE IN SAME CATEGORY
        if (action === "restart") {

            startCategory(selectedCategory);
            return;
        }

        // CHANGE CATEGORY
        if (action === "change") {

            showStartScreen();
            return;
        }

        showStartScreen();
    }

    // CHECK WHETHER USER RETURNED FROM RESULT PAGE
    const pendingAction =
        sessionStorage.getItem(ACTION_KEY);

    if (pendingAction) {

        sessionStorage.removeItem(ACTION_KEY);

        restoreQuiz(pendingAction);

    } else {

        showStartScreen();
    }

})();