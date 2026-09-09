// ================================
// AURACYCLE JAVASCRIPT
// ================================


// 1. GET STARTED BUTTON
// ================================

const startButtons = document.querySelectorAll(".pink-button");

startButtons.forEach(function(button) {

    button.addEventListener("click", function(event) {

        const text = button.innerText.toLowerCase();

        if (
            text.includes("get started") ||
            text.includes("create your account")
        ) {

            event.preventDefault();

            alert(
                "Welcome to AuraCycle 💗\n\n" +
                "Registration feature will be connected with the backend soon."
            );
        }

    });

});


// 2. TRACK NOW BUTTON
// ================================

const trackButton =
    document.querySelector(".hero .pink-button");

if (trackButton) {

    trackButton.addEventListener("click", function(event) {

        event.preventDefault();

        alert(
            "🌸 Cycle Tracking\n\n" +
            "Your cycle tracking dashboard will open here."
        );

    });

}


// 3. FEATURE BUTTONS
// ================================

const featureLinks =
    document.querySelectorAll(".feature-card a");

featureLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const card =
            link.closest(".feature-card");

        if (!card) return;

        const title =
            card.querySelector("h3");

        if (title) {

            alert(
                "✨ " + title.innerText +
                "\n\nThis feature will be available in the AuraCycle dashboard."
            );

        }

    });

});


// ==================================================
// AURA AI ASSISTANT
// ==================================================

const chatBox =
    document.getElementById("chatBox");

const userInput =
    document.getElementById("userInput");

const sendBtn =
    document.getElementById("sendBtn");

const suggestionButtons =
    document.querySelectorAll(".suggestion");

const languageSelect =
    document.getElementById("languageSelect");

const doctorBtn =
    document.getElementById("doctorQuestionsBtn");

const clearBtn =
    document.getElementById("clearChatBtn");


// ==================================================
// GET SAVED HEALTH DATA
// ==================================================

function getHealthData() {

    let history = [];

    try {

        history = JSON.parse(
            localStorage.getItem("auraCycleHistory") || "[]"
        );

    } catch (error) {

        history = [];

    }


    if (history.length > 0) {

        return history[history.length - 1];

    }


    try {

        return JSON.parse(
            localStorage.getItem("auraCycleData") || "null"
        );

    } catch (error) {

        return null;

    }

}


// ==================================================
// ADD MESSAGE
// ==================================================

function addMessage(message, sender) {

    if (!chatBox) return;

    const messageDiv =
        document.createElement("div");

    messageDiv.classList.add(
        "message",
        sender === "user"
            ? "user-message"
            : "ai-message"
    );

    messageDiv.innerHTML = message;

    chatBox.appendChild(messageDiv);

    chatBox.scrollTop =
        chatBox.scrollHeight;

}


// ==================================================
// TYPING INDICATOR
// ==================================================

function showTyping() {

    if (!chatBox) return;

    const typing =
        document.createElement("div");

    typing.id =
        "typingIndicator";

    typing.className =
        "message ai-message";

    typing.innerHTML =
        "Aura is typing...";

    chatBox.appendChild(typing);

    chatBox.scrollTop =
        chatBox.scrollHeight;

}


function removeTyping() {

    const typing =
        document.getElementById(
            "typingIndicator"
        );

    if (typing) {

        typing.remove();

    }

}


// ==================================================
// LANGUAGE
// ==================================================

function getLanguage() {

    if (!languageSelect) {

        return "en";

    }

    return languageSelect.value;

}


// ==================================================
// GET SYMPTOMS
// ==================================================

function getSymptoms(data) {

    if (!data) {

        return "None";

    }


    if (
        Array.isArray(data.symptoms)
    ) {

        return data.symptoms.join(", ");

    }


    if (data.symptom) {

        return data.symptom;

    }


    return "None";

}


// ==================================================
// USER HEALTH CONTEXT
// ==================================================

function getHealthContext() {

    const data =
        getHealthData();


    if (!data) {

        return `
            <b>📊 Your Health Data</b><br><br>

            No cycle data has been saved yet.

            <br><br>

            Please use <b>Track Your Cycle</b>
            first so Aura can provide more
            personalized information.
        `;

    }


    const symptoms =
        getSymptoms(data);


    return `
        <b>📊 Your Recent Health Data</b><br><br>

        📅 Cycle Length:
        ${data.cycleLength || "Not available"} days
        <br>

        🩸 Flow:
        ${data.flow || "Not available"}
        <br>

        🌸 Symptoms:
        ${symptoms}
        <br>

        😴 Sleep:
        ${data.sleep || "Not available"}
        <br>

        🏃 Activity:
        ${data.activity || "Not available"}
        <br>

        😊 Mood:
        ${data.mood || "Not available"}
        <br>

        🧠 Stress:
        ${data.stress || "Not available"}
        <br>

        📝 Notes:
        ${data.notes || "None"}
    `;

}


// ==================================================
// AURA AI RESPONSE
// ==================================================

function getAIResponse(question) {

    const q =
        question.toLowerCase();

    const language =
        getLanguage();

    const data =
        getHealthData();


    // ==================================================
    // RED FLAGS
    // ==================================================

    const emergencyWords = [

        "fainting",
        "severe bleeding",
        "unbearable pain",
        "chest pain",
        "difficulty breathing",
        "suicidal",
        "self harm",
        "heavy bleeding"

    ];


    if (
        emergencyWords.some(
            word => q.includes(word)
        )
    ) {

        if (language === "hi") {

            return `
                ⚠️ <b>Important</b><br><br>

                Aapke bataye symptoms urgent
                medical attention ki zarurat
                ho sakte hain.

                <br><br>

                Please qualified healthcare
                professional ya emergency service
                se promptly contact karein.
            `;

        }


        return `
            ⚠️ <b>Important</b><br><br>

            The symptoms you described may
            require urgent medical attention.

            <br><br>

            Please contact a qualified healthcare
            professional or emergency service
            promptly.
        `;

    }


    // ==================================================
    // MY DATA
    // ==================================================

    if (

        q.includes("my data") ||
        q.includes("my cycle") ||
        q.includes("my symptoms") ||
        q.includes("my health")

    ) {

        return getHealthContext();

    }


    // ==================================================
    // PCOS / PCOD
    // ==================================================

    if (

        q.includes("pcos") ||
        q.includes("pcod")

    ) {

        if (language === "hi") {

            return `
                <b>🌸 PCOS / PCOD</b><br><br>

                PCOS ek hormonal condition hai
                jo menstrual cycles, ovulation aur
                androgen-related symptoms ko affect
                kar sakti hai.

                <br><br>

                Irregular periods ke kai possible
                causes ho sakte hain, isliye sirf
                symptoms ke basis par PCOS diagnose
                nahi kiya ja sakta.

                <br><br>

                Agar cycles repeatedly irregular
                hain ya symptoms concerning hain,
                healthcare professional se evaluation
                discuss karna useful ho sakta hai.
            `;

        }


        return `
            <b>🌸 PCOS / PCOD</b><br><br>

            PCOS is a hormonal condition that can
            affect menstrual cycles, ovulation and
            androgen-related symptoms.

            <br><br>

            Irregular periods can have several
            possible causes, so symptoms alone
            cannot establish a PCOS diagnosis.

            <br><br>

            If your cycles are repeatedly irregular
            or you have concerning symptoms, consider
            discussing them with a healthcare professional.
        `;

    }


    // ==================================================
    // IRREGULAR PERIODS
    // ==================================================

    if (

        q.includes("irregular period") ||
        q.includes("irregular cycle") ||
        q.includes("late period") ||
        q.includes("period late")

    ) {

        if (language === "hi") {

            return `
                <b>📅 Irregular Periods</b><br><br>

                Period timing stress, sleep changes,
                weight changes, exercise, hormonal
                factors aur other health conditions
                jaise multiple factors se influence
                ho sakti hai.

                <br><br>

                Apne cycle dates, symptoms, sleep,
                stress aur lifestyle ko consistently
                track karna useful hai.
            `;

        }


        return `
            <b>📅 Irregular Periods</b><br><br>

            Period timing can be influenced by
            multiple factors including stress,
            sleep changes, weight changes, exercise,
            hormonal factors and other health conditions.

            <br><br>

            Consistently tracking your cycle dates,
            symptoms, sleep, stress and lifestyle
            can help you understand your personal pattern.
        `;

    }


    // ==================================================
    // PERIOD CRAMPS
    // ==================================================

    if (

        q.includes("cramp") ||
        q.includes("period pain") ||
        q.includes("pain during period")

    ) {

        if (language === "hi") {

            return `
                <b>🌸 Period Cramps</b><br><br>

                Mild-to-moderate cramps periods ke
                around common ho sakte hain.

                <br><br>

                Gentle physical activity, adequate
                rest aur heat application kuch
                people ke liye helpful ho sakte hain.

                <br><br>

                Agar pain severe, worsening ya
                daily activities ko significantly
                affect kar raha hai, healthcare
                professional se baat karein.
            `;

        }


        return `
            <b>🌸 Period Cramps</b><br><br>

            Mild-to-moderate cramps can occur
            around periods.

            <br><br>

            Gentle physical activity, adequate rest
            and heat application may be helpful
            for some people.

            <br><br>

            If pain is severe, worsening or
            significantly affecting daily activities,
            consider speaking with a healthcare professional.
        `;

    }


    // ==================================================
    // ACNE
    // ==================================================

    if (
        q.includes("acne") ||
        q.includes("pimples")
    ) {

        return language === "hi"

            ? `
                <b>✨ Acne & Hormonal Changes</b><br><br>

                Acne hormonal changes se influence
                ho sakta hai.

                <br><br>

                Agar acne repeatedly cycle ke
                specific phase mein appear hota hai,
                to us pattern ko track karna useful
                ho sakta hai.
            `

            : `
                <b>✨ Acne & Hormonal Changes</b><br><br>

                Acne can be influenced by hormonal
                changes.

                <br><br>

                If acne repeatedly appears around
                a particular phase of your cycle,
                tracking that pattern may be useful.
            `;

    }


    // ==================================================
    // STRESS
    // ==================================================

    if (

        q.includes("stress") ||
        q.includes("anxiety")

    ) {

        return language === "hi"

            ? `
                <b>🧠 Stress & Cycle</b><br><br>

                Stress menstrual patterns aur
                overall wellbeing ko influence
                kar sakta hai.

                <br><br>

                Aap sleep, stress level, mood aur
                cycle symptoms ko together track
                karke apna personal pattern
                samajh sakti hain.
            `

            : `
                <b>🧠 Stress & Cycle</b><br><br>

                Stress can influence menstrual
                patterns and overall wellbeing.

                <br><br>

                Tracking your sleep, stress level,
                mood and cycle symptoms together
                can help you understand your
                personal pattern.
            `;

    }


    // ==================================================
    // SLEEP
    // ==================================================

    if (
        q.includes("sleep") ||
        q.includes("sleeping")
    ) {

        return language === "hi"

            ? `
                <b>😴 Sleep & Wellbeing</b><br><br>

                Consistent sleep overall health
                aur wellbeing ke liye important hai.

                <br><br>

                Apne sleep pattern ko symptoms
                aur mood ke saath track karein.
            `

            : `
                <b>😴 Sleep & Wellbeing</b><br><br>

                Consistent sleep is important for
                overall health and wellbeing.

                <br><br>

                Try tracking your sleep alongside
                symptoms and mood to identify
                your personal patterns.
            `;

    }


    // ==================================================
    // LIFESTYLE
    // ==================================================

    if (

        q.includes("lifestyle") ||
        q.includes("healthy") ||
        q.includes("wellness") ||
        q.includes("exercise") ||
        q.includes("water")

    ) {

        return language === "hi"

            ? `
                <b>🌿 Lifestyle & Wellness</b><br><br>

                Regular physical activity, adequate
                sleep, balanced nutrition, hydration
                aur stress management overall
                wellbeing ko support kar sakte hain.

                <br><br>

                Apne changes ko AuraCycle mein
                track karein aur dekhein ki
                time ke saath kya patterns appear
                hote hain.
            `

            : `
                <b>🌿 Lifestyle & Wellness</b><br><br>

                Regular physical activity, adequate
                sleep, balanced nutrition, hydration
                and stress management can support
                overall wellbeing.

                <br><br>

                Track your changes in AuraCycle
                and observe how your symptoms
                and wellbeing change over time.
            `;

    }


    // ==================================================
    // DOCTOR
    // ==================================================

    if (

        q.includes("doctor") ||
        q.includes("gynecologist") ||
        q.includes("doctor question")

    ) {

        return `
            🩺 <b>Talking to Your Doctor</b><br><br>

            You can use the
            <b>Doctor Questions</b> button below
            the chat to generate questions based
            on your saved tracking data.
        `;

    }


    // ==================================================
    // DEFAULT RESPONSE
    // ==================================================

    if (language === "hi") {

        return `
            💗 <b>Main Aura hoon.</b><br><br>

            Main aapko menstrual health,
            PCOS/PCOD awareness, symptoms,
            lifestyle aur cycle tracking ke
            baare mein general information
            samajhne mein help kar sakti hoon.

            <br><br>

            Aap pooch sakti hain:

            <br><br>

            • PCOS kya hota hai?<br>
            • Mere cycle mein kya pattern hai?<br>
            • Period cramps ke baare mein batao<br>
            • Stress aur periods ka kya relation hai?<br>
            • Mere saved health data dikhao<br>
            • Doctor se kya questions poochun?
        `;

    }


    return `
        💗 <b>I'm Aura AI.</b><br><br>

        I can help you understand menstrual
        health, PCOS/PCOD awareness, symptoms,
        lifestyle and your tracked cycle data.

        <br><br>

        You can ask:

        <br><br>

        • What is PCOS?<br>
        • What pattern do you see in my cycle?<br>
        • What can help with period cramps?<br>
        • How can stress affect my cycle?<br>
        • Show me my saved health data<br>
        • What questions should I ask my doctor?
    `;

}


// ==================================================
// SEND MESSAGE
// ==================================================

function sendMessage() {

    if (!userInput) {

        return;

    }


    const question =
        userInput.value.trim();


    if (!question) {

        return;

    }


    addMessage(
        question,
        "user"
    );


    userInput.value = "";


    showTyping();


    setTimeout(function() {

        removeTyping();


        const response =
            getAIResponse(question);


        addMessage(
            response,
            "ai"
        );


    }, 700);

}


// ==================================================
// SEND BUTTON
// ==================================================

if (sendBtn) {

    sendBtn.addEventListener(
        "click",
        sendMessage
    );

}


// ==================================================
// ENTER KEY
// ==================================================

if (userInput) {

    userInput.addEventListener(
        "keydown",
        function(event) {

            if (
                event.key === "Enter"
            ) {

                event.preventDefault();

                sendMessage();

            }

        }
    );

}


// ==================================================
// QUICK SUGGESTIONS
// ==================================================

suggestionButtons.forEach(
    function(button) {

        button.addEventListener(
            "click",
            function() {

                if (!userInput) return;

                userInput.value =
                    this.innerText;

                sendMessage();

            }
        );

    }
);


// ==================================================
// DOCTOR QUESTION GENERATOR
// ==================================================

if (doctorBtn) {

    doctorBtn.addEventListener(
        "click",
        function() {

            const data =
                getHealthData();


            if (!data) {

                addMessage(
                    `
                    🩺 <b>Doctor Questions</b><br><br>

                    Please track at least one cycle
                    first. Then Aura can generate
                    questions using your saved data.
                    `,
                    "ai"
                );

                return;

            }


            const symptoms =
                getSymptoms(data);


            const questions = [

                `Could my cycle pattern of ${data.cycleLength || "unknown"} days be worth discussing?`,

                `Should I discuss my reported symptoms (${symptoms}) with a healthcare professional?`,

                `What information should I continue tracking before my next appointment?`,

                `Could my sleep, stress or lifestyle pattern be relevant to my symptoms?`,

                `Are there any evaluations or tests that may be appropriate based on my symptoms?`

            ];


            let html = `
                🩺 <b>Questions You Can Discuss With Your Doctor</b>
                <br><br>
            `;


            questions.forEach(
                function(question, index) {

                    html +=
                        `${index + 1}. ${question}<br><br>`;

                }
            );


            html += `
                <small>
                These are discussion prompts,
                not medical diagnoses or treatment
                recommendations.
                </small>
            `;


            addMessage(
                html,
                "ai"
            );

        }
    );

}


// ==================================================
// CLEAR CHAT
// ==================================================

if (clearBtn) {

    clearBtn.addEventListener(
        "click",
        function() {

            if (!chatBox) return;


            chatBox.innerHTML = "";


            addMessage(
                `
                👋 Hi! I'm <b>Aura AI 💗</b>
                <br><br>

                I'm here to help you understand
                your menstrual cycle, symptoms,
                wellness and general health information.

                <br><br>

                What would you like to know?
                `,
                "ai"
            );

        }
    );

}


// ==================================================
// LOGIN BUTTON
// ==================================================

const loginButton =
    document.querySelector(".login");


if (loginButton) {

    loginButton.addEventListener(
        "click",
        function(event) {

            event.preventDefault();

            alert(
                "🔐 Login\n\n" +
                "Login system will be connected with Flask + MySQL backend."
            );

        }
    );

}


// ==================================================
// FIND DOCTOR
// ==================================================

const doctorButton =
    document.querySelector(
        "#doctor .pink-button"
    );


if (doctorButton) {

    doctorButton.addEventListener(
        "click",
        function(event) {

            event.preventDefault();

            alert(
                "👩‍⚕️ Doctor Connect\n\n" +
                "Doctor search feature will be added soon."
            );

        }
    );

}


// ==================================================
// SCROLL ANIMATION
// ==================================================

const cards =
    document.querySelectorAll(
        ".feature-card, .step, .health-card"
    );


if (
    "IntersectionObserver" in window
) {

    const observer =
        new IntersectionObserver(
            function(entries) {

                entries.forEach(
                    function(entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.style.opacity =
                                "1";

                            entry.target.style.transform =
                                "translateY(0)";

                        }

                    }
                );

            },
            {
                threshold: 0.15
            }
        );


    cards.forEach(
        function(card) {

            card.style.opacity =
                "0";

            card.style.transform =
                "translateY(30px)";

            card.style.transition =
                "all 0.6s ease";

            observer.observe(card);

        }
    );

}

  