/* ==========================================
   ifBridge AI - Emergency Assistant (BridgeAI Agent)
   Autonomous Triage Matrix & Conversational Engine
   ========================================== */

class BridgeAIAgent {
    constructor(messagesContainerId, inputId) {
        this.container = document.getElementById(messagesContainerId);
        this.input = document.getElementById(inputId);
        this.history = [];
    }

    sendPreset(queryText) {
        if (this.input) {
            this.input.value = queryText;
            this.handleSubmit(new Event('submit'));
        }
    }

    handleKeyDown(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            this.handleSubmit(e);
        }
    }

    handleSubmit(e) {
        if (e) e.preventDefault();
        const text = this.input.value.trim();
        if (!text) return;

        // Render User Message
        this.appendMessage('user', text);
        this.input.value = '';

        // Show typing indicator
        const typingId = this.appendTypingIndicator();

        // Generate AI Response with simulated streaming delay
        setTimeout(() => {
            this.removeTypingIndicator(typingId);
            const response = this.generateEmergencyResponse(text);
            this.appendMessage('assistant', response);
        }, 800);
    }

    appendMessage(role, content) {
        if (!this.container) return;
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${role}-message`;

        if (role === 'user') {
            msgDiv.innerHTML = `<div class="message-content">${this.escapeHtml(content)}</div>`;
        } else {
            msgDiv.innerHTML = `
                <div class="message-content">
                    <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px; font-weight:700; color:var(--accent-cyan);">
                        <i class="fa-solid fa-robot"></i> BridgeAI Response Matrix
                    </div>
                    <div>${content}</div>
                </div>
            `;
        }

        this.container.appendChild(msgDiv);
        this.container.scrollTop = this.container.scrollHeight;
    }

    appendTypingIndicator() {
        const id = 'typing-' + Date.now();
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message assistant-message';
        msgDiv.id = id;
        msgDiv.innerHTML = `
            <div class="message-content" style="color:var(--text-muted);">
                <i class="fa-solid fa-circle-notch fa-spin"></i> Analyzing crisis protocol and sensor telemetry...
            </div>
        `;
        this.container.appendChild(msgDiv);
        this.container.scrollTop = this.container.scrollHeight;
        return id;
    }

    removeTypingIndicator(id) {
        const el = document.getElementById(id);
        if (el) el.remove();
    }

    clearHistory() {
        if (!this.container) return;
        this.container.innerHTML = `
            <div class="message system-message">
                <div class="message-content">
                    <i class="fa-solid fa-shield-cat"></i>
                    <div>
                        <strong>BridgeAI Emergency Assistant Active.</strong>
                        <p>History cleared. How can I assist you with immediate survival or shelter navigation?</p>
                    </div>
                </div>
            </div>
        `;
    }

    generateEmergencyResponse(query) {
        const q = query.toLowerCase();

        if (q.includes('purify') || q.includes('water') || q.includes('clean')) {
            return `
                <p><strong>Emergency Water Purification Protocol:</strong></p>
                <ol style="padding-left:20px; margin-top:6px;">
                    <li><strong>Boiling:</strong> Bring water to a rolling boil for at least <strong>1 full minute</strong>. This kills bacteria, viruses, and parasites.</li>
                    <li><strong>Halogen / Chlorine Tablets:</strong> If boiling is not possible, add one chlorine/halogen tablet (e.g., Zeoline) per 20 litres of clear water. Shake well and let stand for 30 minutes before drinking.</li>
                    <li><strong>Filtration:</strong> Strain murky water through multiple layers of clean cotton cloth before disinfection.</li>
                </ol>
                <div style="margin-top:10px; padding:8px; background:rgba(245,158,11,0.15); border-radius:6px; border-left:3px solid var(--accent-amber); font-size:0.85rem;">
                    <i class="fa-solid fa-triangle-exclamation"></i> Never drink untreated floodwater directly—it is contaminated with sewer water and cholera risks.
                </div>
            `;
        }

        if (q.includes('bleed') || q.includes('first aid') || q.includes('wound') || q.includes('injury')) {
            return `
                <p><strong>First Aid Protocol for Severe Bleeding:</strong></p>
                <ul style="padding-left:20px; margin-top:6px;">
                    <li><strong>Direct Pressure:</strong> Place a sterile bandage or clean cloth (like a clean cotton dupatta or towel) firmly over the wound and apply continuous pressure with both hands.</li>
                    <li><strong>Elevate:</strong> Raise the injured limb above heart level while maintaining pressure.</li>
                    <li><strong>Do NOT Remove Soaked Cloths:</strong> If blood seeps through, place another cloth directly on top and keep pressing. Removing cloths disrupts clotting.</li>
                    <li><strong>Tourniquet (Last Resort):</strong> Apply 2-3 inches above the wound on limbs only if life-threatening arterial bleeding persists. Note the exact time applied.</li>
                </ul>
                <p style="margin-top:8px; font-weight:600; color:var(--accent-red);"><i class="fa-solid fa-phone"></i> Call AIIMS Emergency Trauma Centre (+91 11-2658-8500), dial 108 (Ambulance), or activate the red SOS Beacon immediately.</p>
            `;
        }

        if (q.includes('shelter') || q.includes('bed') || q.includes('stay') || q.includes('sleep')) {
            return `
                <p><strong>Nearest Open Relief Shelters with Available Capacity:</strong></p>
                <ul style="padding-left:20px; margin-top:6px;">
                    <li><strong>Kalinga Stadium Evacuation Centre (Sector 1):</strong> <span style="color:var(--accent-green); font-weight:700;">780 Beds Available</span>. Has hot meals (Khichdi), DG backup generators, cattle sheds, and pediatric care.</li>
                    <li><strong>Salt Lake Yuba Bharati Stadium (Sector 4):</strong> <span style="color:var(--accent-green); font-weight:700;">1,150 Beds Available</span>. Equipped with NDRF coordination desk, ISRO satellite phones, and disability access.</li>
                </ul>
                <p style="margin-top:8px;">You can view live directions and layouts in the <strong>Interactive Map</strong> tab.</p>
            `;
        }

        if (q.includes('bag') || q.includes('pack') || q.includes('checklist') || q.includes('prepare')) {
            return `
                <p><strong>Go-Bag (Emergency Evacuation Pack) Essentials:</strong></p>
                <ul style="padding-left:20px; margin-top:6px;">
                    <li>3-day supply of dry rations (Chura-Gur, biscuits, sattu) & bottled water.</li>
                    <li>First-aid kit, ORS packets, chlorine tablets, and prescription medicines.</li>
                    <li>Power bank, fully charged phones, and a battery-operated torch/radio.</li>
                    <li>Waterproof plastic pouch containing Aadhaar card, insurance papers, and cash.</li>
                </ul>
                <p style="margin-top:8px;">Check off items in our <strong>Supplies & Guides</strong> tab to save your list offline!</p>
            `;
        }

        // Generic intelligent fallback answer
        return `
            <p>I have processed your query regarding <em>"${this.escapeHtml(query)}"</em> against current emergency protocols.</p>
            <p style="margin-top:6px;"><strong>Key Actions:</strong></p>
            <ul style="padding-left:20px; margin-top:4px;">
                <li>Ensure you are in a structurally safe location away from powerlines and floodwaters.</li>
                <li>Monitor local emergency broadcasts for Sector updates.</li>
                <li>Use the <strong>Interactive Map</strong> to verify open corridors and avoid hazard zones.</li>
            </ul>
        `;
    }

    escapeHtml(str) {
        return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
}

let aiAgent;
document.addEventListener('DOMContentLoaded', () => {
    aiAgent = new BridgeAIAgent('chatMessages', 'chatInput');
});
