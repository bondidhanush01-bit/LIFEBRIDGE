/* ==========================================
   ifBridge AI - Visual Interactive Map Engine
   Renders SVG vector terrain, hazards, safe corridors,
   shelters, hospitals, and SOS beacons.
   ========================================== */

class CrisisMapEngine {
    constructor(svgId, detailContainerId) {
        this.svg = document.getElementById(svgId);
        this.detailContainer = document.getElementById(detailContainerId);
        this.layers = {
            shelters: true,
            hospitals: true,
            hazards: true,
            routes: true,
            sos: true
        };
        this.selectedMarker = null;
    }

    init() {
        if (!this.svg) return;
        this.renderMap();
        this.bindEvents();
    }

    setLayerState(layerName, isVisible) {
        this.layers[layerName] = isVisible;
        this.renderMap();
    }

    renderMap() {
        this.svg.innerHTML = '';

        // 1. Render SVG Definitions (Gradients & Filters)
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        defs.innerHTML = `
            <radialGradient id="hazardGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#ef4444" stop-opacity="0.6"/>
                <stop offset="70%" stop-color="#dc2626" stop-opacity="0.2"/>
                <stop offset="100%" stop-color="#ef4444" stop-opacity="0"/>
            </radialGradient>
            <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
        `;
        this.svg.appendChild(defs);

        // 2. Map Background Grid Lines & Sector Borders
        const gridGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        gridGroup.setAttribute('class', 'map-grid');
        for (let x = 0; x <= 1000; x += 100) {
            gridGroup.appendChild(this.createLine(x, 0, x, 700, '#1e293b', 1, '4,4'));
        }
        for (let y = 0; y <= 700; y += 100) {
            gridGroup.appendChild(this.createLine(0, y, 1000, y, '#1e293b', 1, '4,4'));
        }

        // Add Sector Text Labels
        const sectorLabels = [
            { text: "SECTOR 1 (NORTHERN RIDGE)", x: 120, y: 50 },
            { text: "SECTOR 2 (WEST HIMALAYAN RIDGE)", x: 120, y: 650 },
            { text: "SECTOR 3 (SUNDARBANS COASTAL)", x: 750, y: 650 },
            { text: "SECTOR 4 (EAST KOLKATA DISTRICT)", x: 800, y: 50 }
        ];
        sectorLabels.forEach(lbl => {
            const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            t.setAttribute('x', lbl.x);
            t.setAttribute('y', lbl.y);
            t.setAttribute('fill', '#475569');
            t.setAttribute('font-size', '12');
            t.setAttribute('font-weight', '700');
            t.setAttribute('letter-spacing', '1');
            t.textContent = lbl.text;
            gridGroup.appendChild(t);
        });
        this.svg.appendChild(gridGroup);

        // 3. Render Routes Layer
        if (this.layers.routes) {
            const routeGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            CRISIS_DATA.routes.forEach(route => {
                const pathD = route.points.reduce((acc, pt, idx) => `${acc} ${idx === 0 ? 'M' : 'L'} ${pt[0]} ${pt[1]}`, '');
                const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                path.setAttribute('d', pathD);
                path.setAttribute('stroke', route.color);
                path.setAttribute('stroke-width', route.status === 'SAFE' ? '5' : '4');
                path.setAttribute('fill', 'none');
                if (route.status !== 'SAFE') path.setAttribute('stroke-dasharray', '8,6');
                path.setAttribute('filter', 'url(#glowEffect)');
                
                path.style.cursor = 'pointer';
                path.onclick = () => this.showLocationDetails(route);
                routeGroup.appendChild(path);
            });
            this.svg.appendChild(routeGroup);
        }

        // 4. Render Hazard Danger Zones Layer
        if (this.layers.hazards) {
            const hazardGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            CRISIS_DATA.hazards.forEach(hz => {
                const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                circle.setAttribute('cx', hz.x);
                circle.setAttribute('cy', hz.y);
                circle.setAttribute('r', hz.radius);
                circle.setAttribute('fill', 'url(#hazardGlow)');
                circle.setAttribute('stroke', '#ef4444');
                circle.setAttribute('stroke-width', '1.5');
                circle.setAttribute('stroke-dasharray', '4,3');
                
                circle.style.cursor = 'pointer';
                circle.onclick = () => this.showLocationDetails(hz);
                hazardGroup.appendChild(circle);
            });
            this.svg.appendChild(hazardGroup);
        }

        // 5. Render Shelters Layer
        if (this.layers.shelters) {
            const shelterGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            CRISIS_DATA.shelters.forEach(sh => {
                const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
                g.setAttribute('transform', `translate(${sh.x}, ${sh.y})`);
                g.style.cursor = 'pointer';
                g.onclick = () => this.showLocationDetails(sh);

                const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
                rect.setAttribute('x', '-16');
                rect.setAttribute('y', '-16');
                rect.setAttribute('width', '32');
                rect.setAttribute('height', '32');
                rect.setAttribute('rx', '8');
                rect.setAttribute('fill', '#f59e0b');
                rect.setAttribute('stroke', '#ffffff');
                rect.setAttribute('stroke-width', '2');
                rect.setAttribute('filter', 'url(#glowEffect)');

                const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
                text.setAttribute('text-anchor', 'middle');
                text.setAttribute('dy', '5');
                text.setAttribute('fill', '#000000');
                text.setAttribute('font-weight', '900');
                text.setAttribute('font-size', '16');
                text.textContent = 'S';

                g.appendChild(rect);
                g.appendChild(text);
                shelterGroup.appendChild(g);
            });
            this.svg.appendChild(shelterGroup);
        }

        // 6. Render Hospitals Layer
        if (this.layers.hospitals) {
            const hospitalGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            CRISIS_DATA.hospitals.forEach(hp => {
                const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
                g.setAttribute('transform', `translate(${hp.x}, ${hp.y})`);
                g.style.cursor = 'pointer';
                g.onclick = () => this.showLocationDetails(hp);

                const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                circle.setAttribute('r', '16');
                circle.setAttribute('fill', '#06b6d4');
                circle.setAttribute('stroke', '#ffffff');
                circle.setAttribute('stroke-width', '2');
                circle.setAttribute('filter', 'url(#glowEffect)');

                const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
                text.setAttribute('text-anchor', 'middle');
                text.setAttribute('dy', '5');
                text.setAttribute('fill', '#ffffff');
                text.setAttribute('font-weight', '900');
                text.setAttribute('font-size', '16');
                text.textContent = '+';

                g.appendChild(circle);
                g.appendChild(text);
                hospitalGroup.appendChild(g);
            });
            this.svg.appendChild(hospitalGroup);
        }

        // 7. Render Active SOS Beacons Layer
        if (this.layers.sos) {
            const sosGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            CRISIS_DATA.initialSosBeacons.forEach((beacon, idx) => {
                const coords = idx === 0 ? [720, 520] : [240, 440];
                const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
                g.setAttribute('transform', `translate(${coords[0]}, ${coords[1]})`);
                g.style.cursor = 'pointer';
                g.onclick = () => this.showLocationDetails({ ...beacon, type: 'sos_beacon' });

                const pulseCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                pulseCircle.setAttribute('r', '22');
                pulseCircle.setAttribute('fill', 'none');
                pulseCircle.setAttribute('stroke', '#a855f7');
                pulseCircle.setAttribute('stroke-width', '2');
                pulseCircle.setAttribute('stroke-dasharray', '3,3');

                const coreCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                coreCircle.setAttribute('r', '10');
                coreCircle.setAttribute('fill', '#a855f7');
                coreCircle.setAttribute('stroke', '#ffffff');
                coreCircle.setAttribute('stroke-width', '2');

                g.appendChild(pulseCircle);
                g.appendChild(coreCircle);
                sosGroup.appendChild(g);
            });
            this.svg.appendChild(sosGroup);
        }
    }

    createLine(x1, y1, x2, y2, stroke, strokeWidth, dashArray) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', x1);
        line.setAttribute('y1', y1);
        line.setAttribute('x2', x2);
        line.setAttribute('y2', y2);
        line.setAttribute('stroke', stroke);
        line.setAttribute('stroke-width', strokeWidth);
        if (dashArray) line.setAttribute('stroke-dasharray', dashArray);
        return line;
    }

    showLocationDetails(item) {
        if (!this.detailContainer) return;

        let html = '';
        if (item.type === 'shelter') {
            const pct = Math.round((item.occupied / item.capacity) * 100);
            html = `
                <div class="detail-header">
                    <span class="facility-type-badge badge-shelter">Evacuation Shelter</span>
                    <h4>${item.name}</h4>
                    <p class="facility-location"><i class="fa-solid fa-location-dot"></i> ${item.area}</p>
                </div>
                <div class="facility-metrics">
                    <div class="metric-box">
                        <span class="metric-label">Occupancy</span>
                        <span class="metric-value">${item.occupied} / ${item.capacity} (${pct}%)</span>
                    </div>
                    <div class="metric-box">
                        <span class="metric-label">Status</span>
                        <span class="metric-value ${item.statusClass}">${item.status}</span>
                    </div>
                </div>
                <div class="detail-section">
                    <strong>Available Amenities:</strong>
                    <div class="tag-cloud" style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;">
                        ${item.amenities.map(a => `<span class="badge" style="background:rgba(255,255,255,0.08); color:white;">${a}</span>`).join('')}
                    </div>
                </div>
                <div class="detail-footer" style="margin-top:16px;">
                    <a href="tel:${item.contact}" class="btn btn-secondary btn-sm btn-block"><i class="fa-solid fa-phone"></i> Call Shelter Hotline</a>
                </div>
            `;
        } else if (item.type === 'hospital') {
            html = `
                <div class="detail-header">
                    <span class="facility-type-badge badge-hospital">Medical & ER Center</span>
                    <h4>${item.name}</h4>
                    <p class="facility-location"><i class="fa-solid fa-location-dot"></i> ${item.area}</p>
                </div>
                <div class="facility-metrics">
                    <div class="metric-box">
                        <span class="metric-label">ER Status</span>
                        <span class="metric-value" style="color:var(--accent-cyan);">${item.erStatus}</span>
                    </div>
                    <div class="metric-box">
                        <span class="metric-label">Free ICU Beds</span>
                        <span class="metric-value">${item.icuFree} Beds</span>
                    </div>
                </div>
                <div class="detail-section">
                    <p style="font-size:0.85rem; color:var(--text-muted);"><strong>Blood Bank:</strong> ${item.bloodBank}</p>
                    <p style="font-size:0.85rem; color:var(--text-muted); margin-top:4px;"><strong>Active Ambulances:</strong> ${item.ambulances} Units</p>
                </div>
                <div class="detail-footer" style="margin-top:16px;">
                    <a href="tel:${item.contact}" class="btn btn-secondary btn-sm btn-block"><i class="fa-solid fa-truck-medical"></i> Dispatch Medical Help</a>
                </div>
            `;
        } else if (item.type === 'sos_beacon') {
            html = `
                <div class="detail-header">
                    <span class="badge badge-critical">Active Community SOS</span>
                    <h4>${item.name}</h4>
                    <p class="facility-location"><i class="fa-solid fa-map-pin"></i> ${item.location}</p>
                </div>
                <div class="detail-section" style="margin-top:12px;">
                    <p style="font-size:0.88rem;"><strong>Emergency Request:</strong> ${item.type}</p>
                    <p style="font-size:0.85rem; color:var(--accent-red); margin-top:4px;"><strong>Urgency Level:</strong> ${item.urgency}</p>
                </div>
                <div class="detail-footer" style="margin-top:16px;">
                    <button class="btn btn-sos btn-sm btn-block" onclick="alert('Rescue Dispatch notified for location: ${item.location}')"><i class="fa-solid fa-paper-plane"></i> Dispatch Rescue Team</button>
                </div>
            `;
        } else {
            html = `
                <div class="detail-header">
                    <h4>${item.name}</h4>
                    <p style="font-size:0.88rem; color:var(--text-muted);">${item.severity || item.status || 'Active Map Vector'}</p>
                </div>
            `;
        }

        this.detailContainer.innerHTML = html;
    }

    bindEvents() {
        const resetBtn = document.getElementById('resetMapViewBtn');
        if (resetBtn) {
            resetBtn.onclick = () => {
                this.renderMap();
                if (this.detailContainer) {
                    this.detailContainer.innerHTML = `
                        <div class="empty-state">
                            <i class="fa-solid fa-hand-pointer"></i>
                            <p>Click on any marker on the map to inspect live status, capacity, or road clearance.</p>
                        </div>
                    `;
                }
            };
        }
    }
}
