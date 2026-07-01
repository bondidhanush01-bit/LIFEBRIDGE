/* ==========================================
   ifBridge AI - Emergency Telemetry & Data Layer
   Contains mock crisis databases, disaster scenarios,
   shelters, hospitals, routes, and AI knowledge base.
   ========================================== */

const CRISIS_DATA = {
    scenarios: {
        cyclone: {
            name: "Bay of Bengal Cyclone 'Amphan' (Category 4)",
            bannerTitle: "CRITICAL CYCLONE WARNING (IMD):",
            bannerText: "Extremely Severe Cyclonic Storm 'Amphan' landfall imminent near Sundarbans & Digha coast. Storm surge of 4-5m expected. Evacuate to Sector 1 & 4 shelters immediately.",
            activeWarnings: "15 Coastal Storm Alerts",
            openShelters: "42 Cyclone Shelters Open",
            freeBeds: "3,400 Beds Free",
            medicalPosts: "22 NDRF Field Camps",
            icuBeds: "68 Available",
            safeRoutes: "5 Clear / 3 Flooded Highways",
            feeds: [
                { id: 1, time: "10 mins ago", title: "Sundarbans Embankment Breach Alert", desc: "Tidal surge breached embankment in Gosaba. Local evacuation under NDRF coordination.", type: "critical" },
                { id: 2, time: "22 mins ago", title: "National Highway 16 Safe Corridor Verified", desc: "Rescue teams confirmed NH-16 elevated causeway remains dry and clear for emergency transit.", type: "normal" },
                { id: 3, time: "45 mins ago", title: "Puri Cyclone Relief Hall Full Capacity", desc: "Shelter #102 reached maximum occupancy. Redirecting incoming villagers to Kalinga Stadium.", type: "warning" }
            ]
        },
        earthquake: {
            name: "Himalayan Faultline Earthquake (Assam/Sikkim)",
            bannerTitle: "NDMA RED EARTHQUAKE ALERT:",
            bannerText: "6.9 Magnitude Tremor registered. Structural collapses reported near Ranipool, Gangtok. Watch for landslides and LPG pipeline leaks.",
            activeWarnings: "18 Critical Structural Hazards",
            openShelters: "28 Army & SDMA Camps",
            freeBeds: "1,250 Beds Free",
            medicalPosts: "35 Mobile Medical Vans",
            icuBeds: "24 Available",
            safeRoutes: "3 Clear / 7 Landslide Blocks",
            feeds: [
                { id: 1, time: "5 mins ago", title: "LPG Bottling Plant Valve Leak near Ranipool", desc: "SDMA Hazmat team deployed. Avoid all open flames in Sector 2 Downtown.", type: "critical" },
                { id: 2, time: "15 mins ago", title: "Army Field Hospital Set up at Gangtok Stadium", desc: "Indian Army Field Trauma unit is operational for triage and minor emergency surgery.", type: "normal" }
            ]
        },
        flashflood: {
            name: "Uttarakhand Cloudburst & Flash Floods",
            bannerTitle: "CLOUD BURST & WATER SURGE WARNING:",
            bannerText: "Alaknanda and Bhagirathi river levels breached danger marks. Landslides blocking Badrinath Highway (NH-58).",
            activeWarnings: "8 Flash Flood Alerts",
            openShelters: "35 SDMA Transit Camps",
            freeBeds: "2,800 Beds Free",
            medicalPosts: "15 Deployed Clinics",
            icuBeds: "82 Available",
            safeRoutes: "6 Clear / 3 Landslide Blocks",
            feeds: [
                { id: 1, time: "12 mins ago", title: "Rishikesh Laxman Jhula Bridge Closed", desc: "Pedestrian and light traffic suspended due to extreme water velocity and floating debris.", type: "warning" }
            ]
        }
    },

    shelters: [
        {
            id: "sh-1",
            name: "Kalinga Stadium Evacuation Centre",
            type: "shelter",
            area: "Sector 1 - Northern Ridge",
            x: 220,
            y: 180,
            capacity: 1200,
            occupied: 420,
            amenities: ["Hot Khichdi & Milk", "DG Power Backup", "Pediatric Care", "Cattle Shelter Area"],
            contact: "+91 1800-345-6789",
            status: "OPEN",
            statusClass: "positive"
        },
        {
            id: "sh-2",
            name: "Puri Cyclone Relief Hall",
            type: "shelter",
            area: "Sector 3 - Coastal Belt",
            x: 720,
            y: 540,
            capacity: 500,
            occupied: 490,
            amenities: ["First Aid & ORS Packs", "Halogen Water Tablets", "Emergency Blankets"],
            contact: "+91 94370-12345",
            status: "NEAR CAPACITY",
            statusClass: "negative"
        },
        {
            id: "sh-3",
            name: "Salt Lake Yuba Bharati Stadium",
            type: "shelter",
            area: "Sector 4 - East District",
            x: 810,
            y: 280,
            capacity: 1500,
            occupied: 350,
            amenities: ["Hot Meals (Dal Bhaat)", "NDRF Medical Desk", "ISRO Satellite Phones", "Disability Ramps"],
            contact: "+91 33-2335-1234",
            status: "OPEN",
            statusClass: "positive"
        },
        {
            id: "sh-4",
            name: "Dehradun DAV College Camp",
            type: "shelter",
            area: "Sector 2 - West Ridge",
            x: 180,
            y: 420,
            capacity: 700,
            occupied: 280,
            amenities: ["Helipad Nearby", "Dry Rations (Chura-Gur)", "Maternity Care Clinic"],
            contact: "+91 135-274-1234",
            status: "OPEN",
            statusClass: "positive"
        }
    ],

    hospitals: [
        {
            id: "hp-1",
            name: "AIIMS Emergency Trauma Centre",
            type: "hospital",
            area: "Sector 1 - Central",
            x: 480,
            y: 220,
            erStatus: "Operational",
            icuFree: 38,
            ambulances: 12,
            bloodBank: "O-, A+ Stocked",
            contact: "+91 11-2658-8500"
        },
        {
            id: "hp-2",
            name: "Apollo Gleneagles ER Hospital",
            type: "hospital",
            area: "Sector 4 - East",
            x: 750,
            y: 190,
            erStatus: "High Load",
            icuFree: 6,
            ambulances: 4,
            bloodBank: "B+ Critical Shortage",
            contact: "+91 33-2320-3040"
        },
        {
            id: "hp-3",
            name: "NDRF Mobile Triage Clinic #2",
            type: "hospital",
            area: "Sector 3 - Coastal Relief Zone",
            x: 620,
            y: 480,
            erStatus: "Active Field Triage",
            icuFree: 15,
            ambulances: 8,
            bloodBank: "Universal Emergency Packs Ready",
            contact: "108"
        }
    ],

    hazards: [
        { id: "hz-1", name: "Sundarbans Coastal Flood Surge Zone", x: 700, y: 560, radius: 110, severity: "CRITICAL FLOOD" },
        { id: "hz-2", name: "Ganga River Bridge Structural Hazard", x: 520, y: 380, radius: 60, severity: "BRIDGE SUSPENDED" },
        { id: "hz-3", name: "NH-58 Landslide Blockage near Rishikesh", x: 320, y: 140, radius: 75, severity: "DEBRIS AVALANCHE" }
    ],

    routes: [
        { id: "rt-1", name: "National Highway 16 Safe Corridor", points: [[180, 420], [380, 320], [600, 260], [810, 280]], status: "SAFE", color: "#10b981" },
        { id: "rt-2", name: "Coastal State Highway Bypass", points: [[700, 560], [620, 480], [520, 380]], status: "SUBMERGED / BLOCKED", color: "#ef4444" }
    ],

    initialSosBeacons: [
        { id: "sos-101", name: "Ramesh Kumar & Family (5 people)", type: "Trapped / Evacuation Needed", location: "Sundarbans Block-II Rooftop", urgency: "CRITICAL", time: "3 mins ago" },
        { id: "sos-102", name: "Aasha Old Age Home Support", type: "Medical Emergency", location: "Ranipool Sector 2 Hill Slope", urgency: "HIGH", time: "14 mins ago" }
    ],

    missingPersons: [
        { id: "mp-1", name: "Anjali Sharma", age: 34, lastSeen: "Gosaba Coastal Market during flood evacuation", status: "Spotted at Kalinga Stadium Shelter", verifiedTime: "1 hr ago" },
        { id: "mp-2", name: "Manoj Mishra", age: 68, lastSeen: "Ranipool Main Bazar during earthquake tremor", status: "Searching / NDRF Team Notified", verifiedTime: "Pending" }
    ],

    volunteerResources: [
        { id: "vr-1", provider: "Deepak Verma", resource: "4x4 Mahindra Thar SUV & Winch Rescue", contact: "+91 98765-43210", area: "Sector 1 & 2" },
        { id: "vr-2", provider: "Sundarbans Fishermen Union", resource: "4x Wooden Motorboats + Lifebuoys", contact: "+91 94321-87654", area: "Sector 3 Coastal Belts" }
    ]
};
