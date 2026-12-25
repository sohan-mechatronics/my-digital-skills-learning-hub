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

    function showStartScreen() {

        quizBox.innerHTML = `
            <h3>Topic-wise Interview Practice</h3>

            <p>Select a category to begin your practice.</p>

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

            <h3>${item.question}</h3>

            <div id="quiz-options" class="quiz-options-list">

                ${item.options.map((option, index) => `
                    <button type="button"
                        class="primary-button quiz-option"
                        data-index="${index}">
                        <span class="option-label">
                            ${String.fromCharCode(65 + index)}.
                        </span>

                        <span class="option-text">${option}</span>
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

        quizBox.innerHTML = `
            <h2>Round Completed!</h2>

            <h1>${score} / ${total}</h1>

            <h3>Your Score: ${percentage}%</h3>

            <hr>

            <h3>Topic-wise Performance</h3>

            ${Object.keys(topicResults).map(topic => {

                const result = topicResults[topic];

                return `
                    <p>
                        <strong>${topic}</strong>:
                        ${result.correct} / ${result.total}
                    </p>
                `;

            }).join("")}

            <hr>

            <h3>Answer Review</h3>

            ${answers.map((answer, index) => `
                <div class="quiz-review-item">

                    <p>
                        <strong>Q${index + 1}.</strong>
                        ${answer.question}
                    </p>

                    <p>
                        Your Answer:
                        ${answer.options[answer.selected]}
                    </p>

                    <p>
                        Correct Answer:
                        ${answer.options[answer.correctAnswer]}
                    </p>

                    <p>
                        ${answer.isCorrect ? "Correct" : "Incorrect"}
                    </p>

                    <p>
                        <strong>Explanation:</strong>
                        ${answer.explanation || "Explanation not available."}
                    </p>

                </div>
            `).join("")}

            <hr>

            <p>
                Questions remaining:
                ${remainingQuestions.length}
            </p>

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