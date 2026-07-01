# LifeBridge AI - Emergency Response & Disaster Assistant

**LifeBridge AI** is an intelligent crisis intelligence and emergency response platform designed under the "Agents for Good" track. It empowers disaster-affected citizens, local volunteers, and rescue teams (NDRF/SDMA) during extreme events like cyclones, earthquakes, and flash floods by providing real-time telemetry, resource locating, and automated first-aid triage.

---

## 🚀 Key Features & Interactive Modules

### 1. Live Crisis Situation Room (Dashboard)
- **Branding**: NDRF & SDMA Joint Disaster Platform (India Crisis Telemetry Hub).
- **Dynamic Scenario Selector**: Updates live alerts, metrics, and incident telemetry instantly:
  - 🌊 **Bay of Bengal Cyclone 'Amphan'** (Active Cyclone landfall warning in Sundarbans/Digha)
  - 🏔️ **Himalayan Faultline Earthquake** (Tremors & structural damage near Gangtok, Sikkim/Assam)
  - 🌧️ **Uttarakhand Cloudburst & Flash Floods** (River surges and landslide blockages on NH-58)
- **Emergency Voice Alert**: Text-to-speech audio alerts for visual/hearing impaired citizens.

#### Telemetry Dashboards:
| Cyclone Amphan | Gangtok Earthquake | Uttarakhand Cloudburst |
| :---: | :---: | :---: |
| ![Amphan Cyclone](images/dashboard_cyclone.png) | ![Gangtok Earthquake](images/dashboard_earthquake.png) | ![Uttarakhand Cloudburst](images/dashboard_flashflood.png) |

---

### 2. Interactive SVG Map & Evacuation Corridors
- Visualizes active zones, open shelters, trauma medical clinics, landslides, and flooding hazards.
- **Dynamic Layers**: Toggle visibility for shelters, hospitals, danger zones, safe roads, or community SOS beacons.
- **Location Detail Inspector**: Click on any map marker to view real-time occupancy status, available amenities, and phone dispatch numbers in the sidebar.

| Map View | Marker Detail Inspection |
| :---: | :---: |
| ![Interactive Map](images/interactive_map.png) | ![Map Marker Inspection](images/interactive_map_detail.png) |

---

### 3. Shelters & Medical ER Locator
- Real-time directory for **Kalinga Stadium Evacuation Centre**, **Salt Lake Stadium**, **AIIMS Emergency Trauma Centre**, and mobile **NDRF Field Clinics**.
- Live bed occupancy tracking, free ICU beds, available ambulances, and direct dial support (e.g. Indian emergency line **108**).
- Search bar with landmark and area filters.

### 4. Community Response & Reunification Hub
- **Volunteer Resources**: Citizens can offer rescue gear (e.g. Mahindra Thar 4x4 with winch, motorboats).
- **Family Reunification**: Register and search verified shelter intakes for missing relatives.

### 5. Supplies & Quick Preparedness Guides
- LocalStorage checklist for survival kit packing (Chlorine tablets, sattu/chura-gur, Aadhaar card copies, ORS packets, flashlights).
- Interactive accordions detailing action protocols for floods, earthquakes, and cyclones.

### 6. BridgeAI Conversational Agent
- Conversational chat agent providing step-by-step guidance on water purification, severe bleeding first-aid, shelter navigation, and evacuation preparation.

---

## 🛠️ User Workflows

```mermaid
graph TD
    A[Disaster Incident Alert] --> B{Choose Role}
    
    B -->|Citizen in Danger| C[SOS Beacon Trigger]
    C -->|Auto-GPS / Detail Entry| D[Broadcast Signal]
    D -->|Updates Live Map| E[NDRF Dispatch Team Notified]
    
    B -->|Evacuee seeking safety| F[Shelters & Map View]
    F -->|Filter by Area/Type| G[Locate Open Shelter/Trauma Bed]
    G -->|Follow Safe Corridor Route| H[Safe Arrival]
    
    B -->|Local Volunteer| I[Community Hub]
    I -->|Offer Mahindra Thar / Boats| J[Registered in Volunteer List]
    J -->|Assigned by Coordinators| E
```

---

## 💻 Local Installation & Preview

The application is built using lightweight, zero-dependency HTML5, CSS design tokens, and modular JavaScript to load instantly in low-bandwidth, crisis-affected environments.

1. Clone this repository:
   ```bash
   git clone https://github.com/bondidhanush01-bit/LIFEBRIDGE.git
   cd LIFEBRIDGE
   ```
2. Start a local server (Python example):
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and navigate to:
   👉 **[http://localhost:8000](http://localhost:8000)**
