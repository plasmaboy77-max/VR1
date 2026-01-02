// Main Telescope VR Application

console.log("Telescope VR App Starting...");

// Wait for A-Frame to load
window.addEventListener('DOMContentLoaded', () => {
    console.log("DOM Loaded");
    
    // Show loading status
    const loadingText = document.getElementById('loading-text');
    if (loadingText) {
        loadingText.textContent = "Loading VR components...";
    }
    
    // Wait for A-Frame to initialize
    if (window.AFRAME) {
        initApp();
    } else {
        document.addEventListener('aframe-loaded', initApp);
    }
});

function initApp() {
    console.log("Initializing Telescope VR App");
    
    // Hide loading screen after 2 seconds
    setTimeout(() => {
        const loading = document.getElementById('loading');
        if (loading) {
            loading.classList.add('fade-out');
            setTimeout(() => {
                loading.style.display = 'none';
            }, 1000);
        }
    }, 2000);
    
    // Initialize AI Assistant
    window.aiAssistant = new AIAssistant();
    
    // Setup telescope part interactions
    setupTelescopeInteractions();
    
    // Setup UI interactions
    setupUIInteractions();
    
    // Setup voice recognition
    setupVoiceRecognition();
    
    console.log("App initialized successfully!");
}

function setupTelescopeInteractions() {
    // Get all telescope parts
    const parts = document.querySelectorAll('.telescope-part');
    
    parts.forEach(part => {
        // Click event
        part.addEventListener('click', function() {
            const partName = this.getAttribute('data-part');
            console.log(`Clicked on: ${partName}`);
            
            // Highlight the part
            highlightPart(this);
            
            // Ask AI about this part
            askAboutPart(partName);
        });
        
        // Hover events
        part.addEventListener('mouseenter', function() {
            this.setAttribute('color', '#FFFF00'); // Yellow on hover
        });
        
        part.addEventListener('mouseleave', function() {
            // Restore original color
            const colors = {
                base: '#8B4513',
                mount: '#808080',
                tube: '#D3D3D3',
                primaryMirror: '#1E90FF',
                secondaryMirror: '#1E90FF',
                eyepiece: '#2F4F4F',
                finderScope: '#696969'
            };
            const partName = this.getAttribute('data-part');
            this.setAttribute('color', colors[partName] || '#FFFFFF');
        });
    });
}

function highlightPart(part) {
    // Add highlight class
    part.classList.add('highlighted');
    
    // Remove highlight after 2 seconds
    setTimeout(() => {
        part.classList.remove('highlighted');
    }, 2000);
}

function askAboutPart(partName) {
    const questions = {
        base: "What is the base of the telescope?",
        mount: "How does the telescope mount work?",
        tube: "What is the purpose of the optical tube?",
        primaryMirror: "What does the primary mirror do?",
        secondaryMirror: "How does the secondary mirror work?",
        eyepiece: "What is the function of the eyepiece?",
        finderScope: "How do I use the finder scope?"
    };
    
    const question = questions[partName] || `Tell me about the ${partName}`;
    
    if (window.aiAssistant) {
        window.aiAssistant.askQuestion(question);
    }
}

function setupUIInteractions() {
    // Mic button
    const micButton = document.getElementById('mic-button');
    if (micButton) {
        micButton.addEventListener('click', () => {
            console.log("Mic button clicked");
            if (window.aiAssistant) {
                window.aiAssistant.startVoiceRecognition();
            }
        });
    }
    
    // Keyboard button
    const keyboardButton = document.getElementById('keyboard-button');
    if (keyboardButton) {
        keyboardButton.addEventListener('click', () => {
            console.log("Keyboard button clicked");
            showVirtualKeyboard();
        });
    }
}

function setupVoiceRecognition() {
    // Check if browser supports speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        console.log("Speech recognition supported");
    } else {
        console.warn("Speech recognition not supported");
        document.getElementById('mic-button').style.display = 'none';
    }
}

function showVirtualKeyboard() {
    // Simple keyboard for demo
    const question = prompt("Ask me about the telescope:", 
        "How does a Newtonian telescope work?");
    
    if (question && window.aiAssistant) {
        window.aiAssistant.askQuestion(question);
    }
}

// Export functions for AI Assistant
window.highlightTelescopePart = function(partName) {
    const part = document.querySelector(`[data-part="${partName}"]`);
    if (part) {
        highlightPart(part);
    }
};

window.updateAssistantText = function(text) {
    const textElement = document.getElementById('assistant-response');
    if (textElement) {
        textElement.setAttribute('value', text);
    }
};