

    // ================================
    // AURACYCLE JAVASCRIPT
    // ================================


    // 1. GET STARTED BUTTON
    // ================================

    const startButtons = document.querySelectorAll(".pink-button");

    startButtons.forEach(function(button) {

        button.addEventListener("click", function(event) {

            const text = button.innerText.toLowerCase();

            // Create Account / Get Started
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

    const trackButton = document.querySelector(".hero .pink-button");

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

            const title =
                card.querySelector("h3").innerText;

            alert(
                "✨ " + title +
                "\n\nThis feature will be available in the AuraCycle dashboard."
            );

        });

    });


    // 4. AURA AI CHAT
    // ================================

    const chatInput =
        document.querySelector(".chat-input");

    const chatButton =
        document.querySelector(".chat-input button");


    if (chatInput && chatButton) {

        // Create actual input box
        chatInput.innerHTML = `
            <input
                type="text"
                id="aiInput"
                placeholder="Ask Aura AI..."
            >

            <button id="sendAI">
                →
            </button>
        `;


        const aiInput =
            document.getElementById("aiInput");

        const sendAI =
            document.getElementById("sendAI");


        // Send message function

        function sendMessage() {

            const message =
                aiInput.value.trim();

            if (message === "") {

                alert("Please type a question first.");

                return;
            }


            // Create user message

            const userMessage =
                document.createElement("div");

            userMessage.className =
                "message user-message";

            userMessage.innerText =
                message;


            // Add message to chat

            document.querySelector(".chat-card")
                .insertBefore(
                    userMessage,
                    chatInput
                );


            // Clear input

            aiInput.value = "";


            // Simple demo AI response

            setTimeout(function() {

                const aiMessage =
                    document.createElement("div");

                aiMessage.className =
                    "message ai-message";

                aiMessage.innerHTML =
                    `
                    💗 I'm Aura AI.

                    I can help you understand
                    your cycle, symptoms and
                    general health information.

                    <br><br>

                    Your question has been
                    received.
                    `;


                document.querySelector(".chat-card")
                    .insertBefore(
                        aiMessage,
                        chatInput
                    );


            }, 700);

        }


        // Button click

        sendAI.addEventListener(
            "click",
            sendMessage
        );


        // Enter key

        aiInput.addEventListener(
            "keypress",
            function(event) {

                if (event.key === "Enter") {

                    sendMessage();

                }

            }
        );

    }


    // 5. LOGIN BUTTON
    // ================================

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


    // 6. FIND DOCTOR
    // ================================

    const doctorButton =
        document.querySelector("#doctor .pink-button");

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


    // 7. SCROLL ANIMATION
    // ================================

    const cards =
        document.querySelectorAll(
            ".feature-card, .step, .health-card"
        );


    const observer =
        new IntersectionObserver(
            function(entries) {

                entries.forEach(function(entry) {

                    if (entry.isIntersecting) {

                        entry.target.style.opacity = "1";

                        entry.target.style.transform =
                            "translateY(0)";

                    }

                });

            },
            {
                threshold: 0.15
            }
        );


    cards.forEach(function(card) {

        card.style.opacity = "0";

        card.style.transform =
            "translateY(30px)";

        card.style.transition =
            "all 0.6s ease";

        observer.observe(card);

    });

