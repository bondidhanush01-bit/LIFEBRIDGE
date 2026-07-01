/* ==========================================
   ifBridge AI - Main Application Controller
   Manages state, navigation, scenario transitions,
   directory filtering, SOS beacon dispatch, and voice broadcasts.
   ========================================== */

class CrisisApp {
    constructor() {
        this.currentTab = 'dashboard';
        this.mapEngine = null;
        this.checklistState = [
            { id: 1, text: "Drinking Water & Chlorine/Halogen Tablets", checked: true },
            { id: 2, text: "Dry Rations (Chura-Gur, Biscuits, Sattu)", checked: true },
            { id: 3, text: "Battery-powered Torch & Extra Power Bank", checked: false },
            { id: 4, text: "First Aid Kit & ORS Packets", checked: true },
            { id: 5, text: "N95 Dust Masks & Whistle", checked: false },
            { id: 6, text: "Soap & Antiseptic Liquid (Dettol/Savlon)", checked: false },
            { id: 7, text: "Cell Phone with Charging Cables", checked: true },
            { id: 8, text: "Aadhaar Card copy & Cash in Waterproof Pouch", checked: false }
        ];
    }

    init() {
        this.initNavigation();
        this.initScenario('cyclone');
        this.renderDirectory();
        this.renderChecklist();
        this.renderVolunteerList();
        this.renderMissingPersonsList();
        this.initMapEngine();
        this.initSosModal();
        this.initModeToggle();
    }

    initNavigation() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetTab = btn.getAttribute('data-tab');
                this.switchTab(targetTab);
            });
        });
    }

    switchTab(tabId) {
        this.currentTab = tabId;

        // Update nav buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            if (btn.getAttribute('data-tab') === tabId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Update sections
        document.querySelectorAll('.tab-content').forEach(sec => {
            if (sec.id === `tab-${tabId}`) {
                sec.classList.add('active');
            } else {
                sec.classList.remove('active');
            }
        });

        // Re-render map if map tab opened
        if (tabId === 'map' && this.mapEngine) {
            setTimeout(() => this.mapEngine.renderMap(), 50);
        }
    }

    initMapEngine() {
        this.mapEngine = new CrisisMapEngine('svgMap', 'mapLocationDetail');
        this.mapEngine.init();
    }

    toggleMapLayer(layerName, isChecked) {
        if (this.mapEngine) {
            this.mapEngine.setLayerState(layerName, isChecked);
        }
    }

    changeScenario(scenarioKey) {
        const scenario = CRISIS_DATA.scenarios[scenarioKey];
        if (!scenario) return;

        // Update Banner
        const titleEl = document.getElementById('bannerAlertTitle');
        const textEl = document.getElementById('bannerAlertText');
        if (titleEl) titleEl.textContent = scenario.bannerTitle;
        if (textEl) textEl.textContent = scenario.bannerText;

        // Update Metrics
        document.getElementById('statActiveWarnings').textContent = scenario.activeWarnings;
        document.getElementById('statOpenShelters').textContent = scenario.openShelters;
        document.getElementById('statFreeBeds').textContent = scenario.freeBeds;
        document.getElementById('statMedicalPosts').textContent = scenario.medicalPosts;
        document.getElementById('statIcuBeds').textContent = 'ICU Beds: ' + scenario.icuBeds.split(' ')[0];
        document.getElementById('statSafeRoutes').textContent = scenario.safeRoutes;

        // Update Feeds
        const feedContainer = document.getElementById('disasterFeedList');
        if (feedContainer) {
            feedContainer.innerHTML = scenario.feeds.map(f => `
                <div class="feed-item ${f.type}">
                    <div class="feed-meta">
                        <span><i class="fa-solid fa-clock"></i> ${f.time}</span>
                        <span class="badge ${f.type === 'critical' ? 'badge-critical' : 'badge-warning'}">${f.type.toUpperCase()}</span>
                    </div>
                    <h3 class="feed-title">${f.title}</h3>
                    <p class="feed-desc">${f.desc}</p>
                </div>
            `).join('');
        }
    }

    initScenario(key) {
        this.changeScenario(key);
        this.renderSosStream();
    }

    renderSosStream() {
        const container = document.getElementById('sosStreamList');
        if (!container) return;
        container.innerHTML = CRISIS_DATA.initialSosBeacons.map(sos => `
            <div class="sos-stream-item">
                <div>
                    <strong>${sos.name}</strong>
                    <span style="color:var(--text-muted); font-size:0.78rem; display:block;">${sos.location} • ${sos.type}</span>
                </div>
                <span class="badge badge-critical">${sos.urgency}</span>
            </div>
        `).join('');
    }

    renderDirectory() {
        const container = document.getElementById('directoryGrid');
        if (!container) return;

        const allItems = [...CRISIS_DATA.shelters, ...CRISIS_DATA.hospitals];
        this.renderDirectoryItems(allItems);
    }

    renderDirectoryItems(items) {
        const container = document.getElementById('directoryGrid');
        if (!container) return;

        if (items.length === 0) {
            container.innerHTML = `<div class="empty-state" style="grid-column: 1/-1;"><i class="fa-solid fa-folder-open"></i><p>No matching emergency facilities found.</p></div>`;
            return;
        }

        container.innerHTML = items.map(item => {
            if (item.type === 'shelter') {
                const pct = Math.round((item.occupied / item.capacity) * 100);
                return `
                    <div class="facility-card">
                        <div>
                            <div class="facility-header">
                                <span class="facility-type-badge badge-shelter">Shelter</span>
                                <span class="badge ${item.statusClass === 'positive' ? 'badge-warning' : 'badge-critical'}">${item.status}</span>
                            </div>
                            <h3 class="facility-title">${item.name}</h3>
                            <p class="facility-location"><i class="fa-solid fa-location-dot"></i> ${item.area}</p>
                            <div class="facility-metrics">
                                <div class="metric-box">
                                    <span class="metric-label">Capacity</span>
                                    <span class="metric-value">${item.occupied}/${item.capacity}</span>
                                </div>
                                <div class="metric-box">
                                    <span class="metric-label">Occupancy %</span>
                                    <span class="metric-value">${pct}%</span>
                                </div>
                            </div>
                        </div>
                        <div class="facility-footer">
                            <a href="tel:${item.contact}" class="btn btn-secondary btn-sm btn-block"><i class="fa-solid fa-phone"></i> Contact</a>
                        </div>
                    </div>
                `;
            } else {
                return `
                    <div class="facility-card">
                        <div>
                            <div class="facility-header">
                                <span class="facility-type-badge badge-hospital">Medical ER</span>
                                <span class="badge badge-warning">${item.erStatus}</span>
                            </div>
                            <h3 class="facility-title">${item.name}</h3>
                            <p class="facility-location"><i class="fa-solid fa-location-dot"></i> ${item.area}</p>
                            <div class="facility-metrics">
                                <div class="metric-box">
                                    <span class="metric-label">Free ICU Beds</span>
                                    <span class="metric-value">${item.icuFree}</span>
                                </div>
                                <div class="metric-box">
                                    <span class="metric-label">Ambulances</span>
                                    <span class="metric-value">${item.ambulances}</span>
                                </div>
                            </div>
                        </div>
                        <div class="facility-footer">
                            <a href="tel:${item.contact}" class="btn btn-secondary btn-sm btn-block"><i class="fa-solid fa-truck-medical"></i> Call ER</a>
                        </div>
                    </div>
                `;
            }
        }).join('');
    }

    filterDirectory() {
        const searchVal = document.getElementById('directorySearchInput').value.toLowerCase();
        const typeVal = document.getElementById('directoryTypeFilter').value;

        let items = [...CRISIS_DATA.shelters, ...CRISIS_DATA.hospitals];

        if (typeVal !== 'all') {
            items = items.filter(i => i.type === typeVal);
        }

        if (searchVal) {
            items = items.filter(i => i.name.toLowerCase().includes(searchVal) || i.area.toLowerCase().includes(searchVal));
        }

        this.renderDirectoryItems(items);
    }

    renderVolunteerList() {
        const container = document.getElementById('volunteerList');
        if (!container) return;
        container.innerHTML = CRISIS_DATA.volunteerResources.map(v => `
            <div class="feed-item normal">
                <div class="feed-meta">
                    <span><i class="fa-solid fa-user-shield"></i> Offered by ${v.provider}</span>
                    <span class="badge badge-warning">${v.area}</span>
                </div>
                <h3 class="feed-title">${v.resource}</h3>
                <p class="feed-desc">Direct Phone: <strong>${v.contact}</strong></p>
            </div>
        `).join('');
    }

    promptAddVolunteer() {
        const res = prompt("Describe the equipment or service you can offer (e.g. 4x4 Jeep, Generator):");
        if (res) {
            CRISIS_DATA.volunteerResources.unshift({
                id: 'vr-' + Date.now(),
                provider: "You (Citizen Volunteer)",
                resource: res,
                contact: "+1 (555) 019-9988",
                area: "Sector 1 & Active Zones"
            });
            this.renderVolunteerList();
            alert("Thank you! Your volunteer equipment offer has been registered.");
        }
    }

    renderMissingPersonsList() {
        const container = document.getElementById('missingPersonsList');
        if (!container) return;
        container.innerHTML = CRISIS_DATA.missingPersons.map(mp => `
            <div class="feed-item ${mp.verifiedTime === 'Pending' ? 'critical' : 'normal'}">
                <div class="feed-meta">
                    <span><i class="fa-solid fa-user"></i> ${mp.name} (Age ${mp.age})</span>
                    <span class="badge ${mp.verifiedTime === 'Pending' ? 'badge-critical' : 'badge-warning'}">${mp.verifiedTime}</span>
                </div>
                <h3 class="feed-title">Status: ${mp.status}</h3>
                <p class="feed-desc">Last seen: ${mp.lastSeen}</p>
            </div>
        `).join('');
    }

    promptReportMissing() {
        const name = prompt("Enter full name of missing family member:");
        if (name) {
            CRISIS_DATA.missingPersons.unshift({
                id: 'mp-' + Date.now(),
                name: name,
                age: 30,
                lastSeen: "Recent Evacuation Zone",
                status: "Reported to intake officers / Searching",
                verifiedTime: "Just Now"
            });
            this.renderMissingPersonsList();
            alert("Missing person report added to shelter intake verification stream.");
        }
    }

    renderChecklist() {
        const container = document.getElementById('survivalChecklist');
        if (!container) return;

        container.innerHTML = this.checklistState.map(item => `
            <label class="checklist-item ${item.checked ? 'checked' : ''}">
                <input type="checkbox" ${item.checked ? 'checked' : ''} onchange="app.toggleChecklist(${item.id}, this.checked)">
                <span>${item.text}</span>
            </label>
        `).join('');

        this.updateChecklistProgress();
    }

    toggleChecklist(id, isChecked) {
        const item = this.checklistState.find(i => i.id === id);
        if (item) {
            item.checked = isChecked;
            this.renderChecklist();
        }
    }

    updateChecklistProgress() {
        const count = this.checklistState.filter(i => i.checked).length;
        const total = this.checklistState.length;
        const badge = document.getElementById('checklistProgress');
        if (badge) badge.textContent = `${count}/${total} Packed`;
    }

    toggleAccordion(btn) {
        const item = btn.parentElement;
        item.classList.toggle('active');
    }

    initSosModal() {
        const triggerBtn = document.getElementById('triggerSosBtn');
        if (triggerBtn) {
            triggerBtn.onclick = () => {
                document.getElementById('sosModal').classList.add('active');
            };
        }
    }

    closeSosModal() {
        document.getElementById('sosModal').classList.remove('active');
    }

    getMockGpsLocation() {
        document.getElementById('sosLocation').value = "GPS Lat 22.012, Long 88.843 (Sundarbans Block-II High Ground)";
    }

    handleSosSubmit(e) {
        e.preventDefault();
        const name = document.getElementById('sosName').value;
        const type = document.getElementById('sosEmergencyType').value;
        const urgency = document.getElementById('sosUrgency').value;
        const loc = document.getElementById('sosLocation').value;

        CRISIS_DATA.initialSosBeacons.unshift({
            id: 'sos-' + Date.now(),
            name: name,
            type: type,
            location: loc,
            urgency: urgency,
            time: "Just Now"
        });

        this.renderSosStream();
        if (this.mapEngine) this.mapEngine.renderMap();
        this.closeSosModal();

        alert(`🚨 SOS BEACON TRANSMITTED! Rescue coordinators tagged your position (${loc}). Keep your radio/phone active.`);
    }

    initModeToggle() {
        const toggleBtn = document.getElementById('modeToggle');
        if (toggleBtn) {
            toggleBtn.onclick = () => {
                document.body.classList.toggle('low-bandwidth-mode');
                const status = document.getElementById('modeStatusText');
                if (document.body.classList.contains('low-bandwidth-mode')) {
                    status.textContent = 'Low-Bandwidth Mode (Active)';
                    toggleBtn.style.borderColor = 'var(--accent-green)';
                } else {
                    status.textContent = 'Normal Mode';
                    toggleBtn.style.borderColor = 'var(--border-color)';
                }
            };
        }
    }

    speakAlert() {
        const text = document.getElementById('bannerAlertText').textContent;
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance("Emergency Alert Broadcast. " + text);
            utterance.rate = 1.0;
            window.speechSynthesis.speak(utterance);
        } else {
            alert("Emergency Alert Broadcast: " + text);
        }
    }
}

let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new CrisisApp();
    app.init();
    
    // Close Banner Event
    const closeBanner = document.getElementById('closeBannerBtn');
    if (closeBanner) {
        closeBanner.onclick = () => {
            document.getElementById('emergencyBanner').style.display = 'none';
        };
    }
});
