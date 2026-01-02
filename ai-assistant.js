// AI Assistant for Telescope VR

class AIAssistant {
    constructor() {
        console.log("AI Assistant Initializing...");
        
        // Knowledge base about telescopes
        this.knowledgeBase = {
            base: {
                name: "Telescope Base",
                description: "The stable foundation that prevents vibrations. It keeps the telescope steady during observation.",
                function: "Provides stability and support",
                tip: "A heavy base reduces shaking when you touch the telescope."
            },
            mount: {
                name: "Telescope Mount",
                description: "The support system that allows telescope movement. It lets you point at different parts of the sky.",
                function: "Allows smooth movement and tracking",
                types: "Alt-Azimuth (up/down, left/right) or Equatorial (tracks stars)"
            },
            tube: {
                name: "Optical Tube",
                description: "The main cylindrical body that houses the mirrors. It blocks stray light and protects the optics.",
                function: "Contains and protects the optical system",
                material: "Usually made of aluminum or carbon fiber"
            },
            primaryMirror: {
                name: "Primary Mirror",
                description: "A large concave parabolic mirror at the bottom. It collects and focuses light from celestial objects.",
                function: "Collects and focuses incoming light",
                size: "Diameter determines light-gathering ability"
            },
            secondaryMirror: {
                name: "Secondary Mirror",
                description: "A small flat mirror that redirects light to the eyepiece. It's held by thin supports called spider vanes.",
                function: "Redirects light path to the side",
                position: "Placed at a 45-degree angle"
            },
            eyepiece: {
                name: "Eyepiece",
                description: "A small lens system that magnifies the focused image. Different eyepieces give different magnifications.",
                function: "Magnifies the image for viewing",
                magnification: "Telescope focal length ÷ eyepiece focal length"
            },
            finderScope: {
                name: "Finder Scope",
                description: "A small, low-power telescope with crosshairs. It helps locate objects before using the main telescope.",
                function: "Helps aim the main telescope",
                magnification: "Usually 5x to 10x power"
            },
            general: {
                howItWorks: "Light enters tube → Hits primary mirror → Reflects to secondary mirror → Redirects to eyepiece → You see magnified image.",
                advantages: [
                    "No color distortion (unlike lens telescopes)",
                    "More affordable for large sizes",
                    "Excellent for deep space objects"
                ],
                history: "Invented by Isaac Newton in 1668 to solve the color fringing problem in refracting telescopes."
            }
        };
        
        this.initVoiceRecognition();
        console.log("AI Assistant Ready!");
    }
    
    initVoiceRecognition() {
        if (annyang) {
            const commands = {
                'hello': () => this.speak("Hello! I'm your telescope assistant."),
                'what is this': () => this.askAboutCurrentPart(),
                'explain telescope': () => this.explainTelescope(),
                'how does it work': () => this.explainHowItWorks(),
                'thank you': () => this.speak("You're welcome! Ask me anything else.")
            };
            
            annyang.addCommands(commands);
            
            annyang.addCallback('result', (phrases) => {
                if (phrases[0]) {
                    this.processQuestion(phrases[0]);
                }
            });
        }
    }
    
    startVoiceRecognition() {
        if (annyang) {
            annyang.start({ autoRestart: false, continuous: false });
            this.speak("I'm listening...");
        } else {
            this.speak("Voice recognition not available. Please type your question.");
        }
    }
    
    askQuestion(question) {
        console.log("Question:", question);
        
        // Show thinking
        this.speak("Let me think about that...");
        
        // Process after delay
        setTimeout(() => {
            const response = this.getResponse(question);
            this.speak(response);
            
            // Highlight mentioned parts
            this.highlightMentionedParts(response);
        }, 1000);
    }
    
    getResponse(question) {
        const lowerQuestion = question.toLowerCase();
        
        // Check for specific part questions
        for (const part in this.knowledgeBase) {
            if (part !== 'general') {
                const partInfo = this.knowledgeBase[part];
                if (lowerQuestion.includes(part) || 
                    lowerQuestion.includes(partInfo.name.toLowerCase())) {
                    
                    return this.formatPartResponse(partInfo);
                }
            }
        }
        
        // General questions
        if (lowerQuestion.includes('how work') || lowerQuestion.includes('how does it work')) {
            return `Here's how it works:\n${this.knowledgeBase.general.howItWorks}\n\nWould you like to know about a specific part?`;
        }
        
        if (lowerQuestion.includes('advantage') || lowerQuestion.includes('benefit')) {
            return `Advantages of Newtonian telescopes:\n• ${this.knowledgeBase.general.advantages.join('\n• ')}\n\nWhat else would you like to know?`;
        }
        
        if (lowerQuestion.includes('history')) {
            return `${this.knowledgeBase.general.history}\n\nNewton's design was revolutionary because it used mirrors instead of lenses.`;
        }
        
        // Default response
        return `I can explain how Newtonian telescopes work, their parts, or their advantages.\n\nTry asking about:\n• "How does it work?"\n• "What does the primary mirror do?"\n• "What are the advantages?"\n\nOr click on any part of the telescope!`;
    }
    
    formatPartResponse(partInfo) {
        let response = `**${partInfo.name}**\n\n${partInfo.description}\n\n`;
        
        if (partInfo.function) {
            response += `**Function:** ${partInfo.function}\n`;
        }
        
        // Add other info
        for (const key in partInfo) {
            if (key !== 'name' && key !== 'description' && key !== 'function') {
                if (Array.isArray(partInfo[key])) {
                    response += `**${key}:** ${partInfo[key].join(', ')}\n`;
                } else {
                    response += `**${key}:** ${partInfo[key]}\n`;
                }
            }
        }
        
        response += `\nWould you like to know about another part?`;
        return response;
    }
    
    speak(text) {
        // Update the VR display
        if (window.updateAssistantText) {
            window.updateAssistantText(text);
        }
        
        // Also try text-to-speech if available
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 1.0;
            utterance.pitch = 1.0;
            utterance.volume = 0.8;
            speechSynthesis.speak(utterance);
        }
        
        console.log("AI:", text);
    }
    
    highlightMentionedParts(response) {
        const parts = ['base', 'mount', 'tube', 'primaryMirror', 'secondaryMirror', 'eyepiece', 'finderScope'];
        
        parts.forEach(part => {
            if (response.toLowerCase().includes(part.toLowerCase())) {
                if (window.highlightTelescopePart) {
                    window.highlightTelescopePart(part);
                }
            }
        });
    }
    
    processQuestion(question) {
        this.askQuestion(question);
    }
    
    askAboutCurrentPart() {
        this.speak("Please click on a telescope part, then ask 'what is this'");
    }
    
    explainTelescope() {
        this.speak("This is a Newtonian reflecting telescope. It uses mirrors instead of lenses to gather and focus light.");
    }
    
    explainHowItWorks() {
        this.speak(this.knowledgeBase.general.howItWorks);
    }
}