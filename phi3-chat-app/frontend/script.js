document.addEventListener("DOMContentLoaded", () => {
    const chatBox = document.getElementById("chat-box");
    const messageInput = document.getElementById("message-input");
    const sendBtn = document.getElementById("send-btn");

    function createBotAvatar() {
        return `
        <div class="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex shrink-0 items-center justify-center shadow-md mt-1">
            <i class="ph ph-robot text-sm text-white"></i>
        </div>
        `;
    }

    function createUserAvatar() {
        return `
        <div class="w-8 h-8 rounded-full bg-slate-700 border border-slate-600 flex shrink-0 items-center justify-center shadow-md mt-1">
            <i class="ph ph-user text-sm text-slate-300"></i>
        </div>
        `;
    }

    function appendMessage(text, sender) {
        const wrapperDiv = document.createElement("div");
        wrapperDiv.classList.add("flex", "items-start", "gap-4", "animate-fade-in-up", "w-full");
        
        const messageDiv = document.createElement("div");
        messageDiv.classList.add("px-5", "py-4", "rounded-2xl", "shadow-sm", "max-w-[85%]", "leading-relaxed", "text-sm");

        if (sender === "user") {
            wrapperDiv.classList.add("flex-row-reverse");
            messageDiv.classList.add("bg-gradient-to-tr", "from-blue-600", "to-blue-500", "text-white", "rounded-tr-sm", "shadow-blue-500/20");
            wrapperDiv.innerHTML = createUserAvatar();
        } else {
            messageDiv.classList.add("bg-slate-800/80", "border", "border-slate-700", "backdrop-blur-md", "text-slate-200", "rounded-tl-sm");
            wrapperDiv.innerHTML = createBotAvatar();
        }
        
        // Sécuriser et formater le texte
        const escapedText = text.replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>");
        messageDiv.innerHTML = escapedText;
        
        wrapperDiv.appendChild(messageDiv);
        chatBox.appendChild(wrapperDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    function showTypingIndicator() {
        const loadingId = "loading-" + Date.now();
        const wrapperDiv = document.createElement("div");
        wrapperDiv.id = loadingId;
        wrapperDiv.classList.add("flex", "items-start", "gap-4", "animate-fade-in-up", "w-full");
        
        const messageDiv = document.createElement("div");
        messageDiv.classList.add("bg-slate-800/80", "border", "border-slate-700", "backdrop-blur-md", "px-5", "py-4", "rounded-2xl", "rounded-tl-sm", "flex", "gap-1.5", "items-center", "shadow-sm", "h-[44px]");
        
        messageDiv.innerHTML = `
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        `;

        wrapperDiv.innerHTML = createBotAvatar();
        wrapperDiv.appendChild(messageDiv);
        chatBox.appendChild(wrapperDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
        
        return loadingId;
    }

    async function sendMessage() {
        const text = messageInput.value.trim();
        if (!text) return;

        // Désactiver l'input pendant le chargement
        messageInput.disabled = true;
        sendBtn.disabled = true;

        appendMessage(text, "user");
        messageInput.value = "";
        
        const loadingId = showTypingIndicator();

        try {
            const response = await fetch("http://localhost:8000/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: text })
            });

            const data = await response.json();
            
            document.getElementById(loadingId).remove();

            if (response.ok) {
                appendMessage(data.response, "bot");
            } else {
                appendMessage("❌ Erreur côté serveur: " + JSON.stringify(data.detail), "bot");
            }
        } catch (error) {
            document.getElementById(loadingId).remove();
            appendMessage("❌ Erreur de connexion avec le backend (FastAPI).", "bot");
            console.error("Fetch Error:", error);
        } finally {
            // Réactiver l'input
            messageInput.disabled = false;
            sendBtn.disabled = false;
            setTimeout(() => messageInput.focus(), 10);
        }
    }

    sendBtn.addEventListener("click", sendMessage);
    messageInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
});
