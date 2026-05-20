	document.addEventListener('DOMContentLoaded', () => {
    // --- 1. CAMBIO DE COLOR GLOBAL (DEGRADADO Y FONDO) ---
    const hero = document.querySelector('.hero-section');
    const root = document.documentElement; // Para acceder a las variables CSS

    const colors = [
        ['#ffffff', '#a60857'], ['#ffffff', '#1a2a6c'], ['#ffffff', '#b21f1f'],
        ['#ffffff', '#159957'], ['#ffffff', '#4e54c8'], ['#ffffff', '#7f00ff'],
        ['#ffffff', '#0369a1'], ['#ffffff', '#0f766e'], ['#ffffff', '#be123c'],
        ['#ffffff', '#2563eb']
    ];
    
    const randomPair = colors[Math.floor(Math.random() * colors.length)];
    const primaryColor = randomPair[1];

    if (hero) {
        hero.style.background = `linear-gradient(180deg, ${randomPair[0]} 20%, ${primaryColor} 80%)`;
    }
    
    // Cambiamos el color de fondo de la variable CSS para que coincida con el degradado
    root.style.setProperty('--bg-soft', primaryColor);
    window.currentThemeColor = primaryColor;

    // --- 2. CREACIÓN DEL CHAT INTERACTIVO ---
    const chatContainer = document.createElement('div');
    chatContainer.id = 'chat-ia-container';
    chatContainer.innerHTML = `
        <div id="chat-window" style="display:none; position:fixed; bottom:90px; right:20px; width:300px; height:400px; background:white; border-radius:15px; box-shadow: 0 10px 25px rgba(0,0,0,0.2); z-index:1000; flex-direction:column; font-family: sans-serif; overflow:hidden;">
            <div id="chat-header" style="background:${primaryColor}; color:white; padding:15px; font-weight:bold;">Asistente IA Conectado</div>
            <div id="chat-messages" style="flex:1; padding:15px; overflow-y:auto; font-size:14px; color:#333;">
                <p><strong>IA:</strong> ¡Hola! Estoy conectado a la red de TegnoLogia y al conocimiento global. ¿En qué puedo ayudarte hoy?</p>
            </div>
            <div style="display:flex; border-top:1px solid #eee;">
                <input type="text" id="chat-input" placeholder="Pregunta lo que sea..." style="flex:1; border:none; padding:10px; outline:none;">
                <button id="chat-send" style="background:${primaryColor}; color:white; border:none; padding:10px 15px; cursor:pointer;">↑</button>
            </div>
        </div>
        <button id="chat-toggle" style="position:fixed; bottom:20px; right:20px; width:60px; height:60px; border-radius:50%; background:${primaryColor}; color:white; border:none; font-size:24px; cursor:pointer; z-index:1000;">💬</button>
    `;
    document.body.appendChild(chatContainer);

    // --- 3. LÓGICA DE RESPUESTA (WEB + LOCAL) ---
    const getBotResponse = async (msg) => {
        const query = msg.toLowerCase().trim();
        
        // Simulación de búsqueda en "Base de Datos Global" para temas fuera de la página
        const conocimientoGlobal = {
            "quien es alan turing": "Alan Turing fue un matemático y criptógrafo británico, considerado el padre de la computación y la IA. Es famoso por descifrar el código Enigma.",
            "que es chatgpt": "Es un modelo de lenguaje de IA generativa desarrollado por OpenAI, basado en la arquitectura Transformer.",
            "futuro de la ia": "Para 2026, se espera que la IA pase de ser una herramienta de consulta a agentes autónomos (IA Agéntica) que ejecutan tareas completas."
        };

        // 1. Buscar en el contenido local de la página
        const elements = document.querySelectorAll('h1, h2, h3, p, article');
        let localMatch = "";
        elements.forEach(el => {
            if (el.innerText.toLowerCase().includes(query) && !el.closest('#chat-ia-container')) {
                localMatch = el.innerText.substring(0, 150) + "...";
            }
        });

        if (localMatch) return `[Local] Encontré esto en la página: "${localMatch}"`;

        // 2. "Conexión a la red" (Búsqueda en conocimiento simulado)
        for (let key in conocimientoGlobal) {
            if (query.includes(key)) return `[Web Search] ${conocimientoGlobal[key]}`;
        }

        return "Estoy procesando tu duda a través de mis módulos de lenguaje. Parece un tema complejo, ¿podrías ser más específico?";
    };

    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    
    const sendMessage = async () => {
        const text = chatInput.value.trim();
        if (text) {
            chatMessages.innerHTML += `<p style="text-align:right;"><strong>Tú:</strong> ${text}</p>`;
            chatInput.value = '';
            const response = await getBotResponse(text);
            setTimeout(() => {
                chatMessages.innerHTML += `<p><strong>IA:</strong> ${response}</p>`;
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 800);
        }
    };

    document.getElementById('chat-send').onclick = sendMessage;
    document.getElementById('chat-toggle').onclick = () => {
        const win = document.getElementById('chat-window');
        win.style.display = win.style.display === 'none' ? 'flex' : 'none';
    };
});