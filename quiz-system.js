/* ==========================================
   MY DIGITAL SKILLS LEARNING HUB
   INTERACTIVE QUIZ SYSTEM
========================================== */

(function () {
    "use strict";

    const ROUND_SIZE = 10;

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

    function shuffle(array) {
        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }

        return result;
    }
    function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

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

            <button type="button"
                class="primary-button"
                id="start-quiz">
                Start Quiz
            </button>
        `;

        const select = document.getElementById("quiz-topic");
        const status = document.getElementById("quiz-bank-status");

        function updateStatus() {
            const bank = window.quizQuestionBank?.[select.value] || [];

            status.textContent =
                bank.length + " questions available in this category.";
        }

        select.addEventListener("change", updateStatus);
        updateStatus();

       document.getElementById("start-quiz")
    .addEventListener("click", function () {

        const studentName = document
            .getElementById("student-name")
            .value.trim();

        if (!studentName) {
            alert("Please enter your name before starting the quiz.");
            return;
        }

        sessionStorage.setItem("skStudentName", studentName);

        startCategory(select.value);
    });
    }

    function startCategory(category) {

        const bank = window.quizQuestionBank?.[category] || [];

        if (bank.length === 0) {
            alert("Question bank is not available yet.");
            return;
        }

        selectedCategory = category;
        remainingQuestions = shuffle(bank);

        roundNumber = 1;

        startNextRound();
    }

    function startNextRound() {

        currentRound = remainingQuestions.splice(0, ROUND_SIZE);

        currentIndex = 0;
        score = 0;
        answers = [];

        showQuestion();
    }

    function showQuestion() {

        const item = currentRound[currentIndex];

        quizBox.innerHTML = `
            <p>
                <strong>${categoryNames[selectedCategory]}</strong>
                | Round ${roundNumber}
            </p>

            <p>
                Question ${currentIndex + 1}
                of ${currentRound.length}
            </p>

            <p>
                Topic: ${item.topic || "General"}
            </p>

           <h3>${escapeHTML(item.question)}</h3>

            <div id="quiz-options" class="quiz-options-list">

                ${item.options.map((option, index) => `
                    <button type="button"
                        class="primary-button quiz-option"
                        data-index="${index}">
                        <span class="option-label">
                            ${String.fromCharCode(65 + index)}.
                        </span>
                        <span class="option-text">${escapeHTML(option)}</span>
                    </button>
                `).join("")}

            </div>

            <p id="quiz-feedback"></p>

            <button type="button"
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

                    if (correct) score++;

                    answers[currentIndex] = {
                        question: item.question,
                        topic: item.topic || "General",
                        selected: selected,
                        correctAnswer: item.answer,
                        isCorrect: correct,
                        options: item.options,
                        explanation: item.explanation || "Explanation not available."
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
                        (item.explanation || "Explanation not available.");

                    document.getElementById("next-question").disabled = false;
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

    function showResult() {

        const total = currentRound.length;
        const percentage = Math.round((score / total) * 100);

        const topicResults = {};

        answers.forEach(answer => {

            const topic = answer.topic;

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
    // SAVE QUIZ RESULT FOR THE DEDICATED RESULT PAGE

const quizResultData = {
    score: score,
    total: total,
    percentage: percentage,
    category: categoryNames[selectedCategory],
    roundNumber: roundNumber,
    remainingQuestions: remainingQuestions.length,
    topicResults: topicResults,
    answers: answers
};

sessionStorage.setItem(
    "skQuizResult",
    JSON.stringify(quizResultData)
);

window.location.href = "quiz-result.html";
return;

       quizBox.innerHTML = `
    <div class="quiz-dashboard">

        <div class="quiz-dashboard-header">
            <h2>Quiz Performance Dashboard</h2>
            <p>Round ${roundNumber} | ${categoryNames[selectedCategory]}</p>
        </div>

        <!-- THREE-PART PERFORMANCE ROW -->
        <div class="quiz-top-summary">

            <!-- LEFT: YOUR SCORE -->
            <div class="quiz-score-overview">
                <div class="quiz-score-main">
                    <span class="quiz-score-label">Your Score</span>
                    <h1>${score}<span> / ${total}</span></h1>
                    <p>${percentage}% Accuracy</p>
                </div>
            </div>

            <!-- CENTRE: PERFORMANCE OVERVIEW -->
            <div class="quiz-overview-panel">
                <h3>Performance Overview</h3>

                <div class="quiz-score-cards">
                    <div class="quiz-stat-card">
                        <span>Total Questions</span>
                        <h3>${total}</h3>
                    </div>

                    <div class="quiz-stat-card">
                        <span>Correct Answers</span>
                        <h3>${score}</h3>
                    </div>

                    <div class="quiz-stat-card">
                        <span>Incorrect Answers</span>
                        <h3>${total - score}</h3>
                    </div>

                    <div class="quiz-stat-card">
                        <span>Accuracy</span>
                        <h3>${percentage}%</h3>
                    </div>
                </div>
            </div>

            <!-- RIGHT: TOPIC-WISE PERFORMANCE -->
            <div class="quiz-topic-panel">
                <h3>Topic-wise Performance</h3>

                <div class="quiz-topic-list">
                    ${Object.keys(topicResults).map(topic => {
                        const result = topicResults[topic];
                        const rate = Math.round(
                            (result.correct / result.total) * 100
                        );

                        return `
                            <div class="quiz-topic-item">
                                <div class="quiz-topic-info">
                                    <strong>${escapeHTML(topic)}</strong>
                                    <span>${result.correct}/${result.total}</span>
                                </div>

                                <div class="quiz-progress-track">
                                    <div class="quiz-progress-fill"
                                         style="width: ${rate}%">
                                    </div>
                                </div>

                                <small>${rate}% Accuracy</small>
                            </div>
                        `;
                    }).join("")}
                </div>
            </div>

        </div>

        <div class="quiz-dashboard-section">
            <h3>Answer Review</h3>

            <div class="quiz-review-list">
    ${answers.map((answer, index) => `
        <div class="quiz-review-item ${answer.isCorrect ? "review-correct" : "review-incorrect"}">

            <div class="quiz-review-heading">
                <strong>Q. ${escapeHTML(answer.question)}</strong>
            </div>

            <div class="quiz-review-answer">
                <span>
                    Your answer: ${escapeHTML(answer.options[answer.selected])}
                    (${answer.isCorrect ? "Correct" : "Incorrect"})
                </span>

                ${!answer.isCorrect ? `
                    <span class="quiz-review-correct-inline">
                        | Correct Ans: ${escapeHTML(answer.options[answer.correctAnswer])}
                    </span>
                ` : ""}
            </div>

            <div class="quiz-review-explanation">
                <strong>EXP:</strong>
                <span>${escapeHTML(answer.explanation || "Explanation not available.")}</span>
            </div>

        </div>
    `).join("")}
</div>
        </div>

        <div class="quiz-dashboard-footer">
            <p>Questions remaining: ${remainingQuestions.length}</p>

            <button type="button"
                class="primary-button"
                id="next-round"
                ${remainingQuestions.length === 0 ? "disabled" : ""}>
                Next 10 Questions
            </button>

            <button type="button"
                class="primary-button"
                id="restart-quiz">
                Start Fresh Practice
            </button>

            <button type="button"
                class="primary-button"
                id="change-category">
                Change Category
            </button>
        </div>

    </div>
`;
        document.getElementById("next-round")
            .addEventListener("click", function () {

                if (remainingQuestions.length === 0) return;

                roundNumber++;

                startNextRound();
            });

        document.getElementById("restart-quiz")
            .addEventListener("click", function () {

                startCategory(selectedCategory);
            });

        document.getElementById("change-category")
            .addEventListener("click", showStartScreen);
    }

    showStartScreen();

})();