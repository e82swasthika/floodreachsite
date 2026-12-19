// ==========================================
// FLOODREACH - COMPLETE JAVASCRIPT
// One Map + GPS + Location Search + Risk Circles
// ==========================================
let currentMapLatitude = null;
let currentMapLongitude = null;
let currentMapLocationName = "";

let reliefCentres = [];
let reliefMarkers = [];
let reliefRouteLayer = null;
let currentLanguage = "en";
let currentTextSize = 18;

let gpsMapInstance = null;
let searchMarker = null;
let riskCircle = null;
let floodLegendControl = null;

// ==========================================
// 1. LANGUAGE TRANSLATIONS
// ==========================================

const translations = {
    en: {
        welcome: "Welcome to FloodReach",
        tagline: "Early Warning, Safer Tomorrow. Stay informed. Stay safe.",
        alert: "⚠️ Emergency Alert",
        message: "Please follow official weather and disaster warnings.",
        locationDescription: "Enter your area to check its flood-risk level.",
        checkRisk: "Check Flood Risk",
        locationTitle: "Check Your Location's Flood Risk",
        mapTitle: "Flood Risk Map"
    },

    ta: {
        welcome: "FloodReach-க்கு வரவேற்கிறோம்",
        tagline: "முன்கூட்டிய எச்சரிக்கை, பாதுகாப்பான நாளை.",
        alert: "⚠️ அவசர எச்சரிக்கை",
        message: "அதிகாரப்பூர்வ வானிலை மற்றும் பேரிடர் எச்சரிக்கைகளைப் பின்பற்றவும்.",
        locationDescription: "உங்கள் பகுதியின் வெள்ள அபாயத்தைச் சரிபார்க்கவும்.",
        checkRisk: "வெள்ள அபாயத்தைச் சரிபார்க்கவும்",
        locationTitle: "உங்கள் பகுதியின் வெள்ள அபாயம்",
        mapTitle: "வெள்ள அபாய வரைபடம்"
    },

    hi: {
        welcome: "FloodReach में आपका स्वागत है",
        tagline: "समय पर चेतावनी, सुरक्षित भविष्य।",
        alert: "⚠️ आपातकालीन चेतावनी",
        message: "कृपया आधिकारिक मौसम चेतावनियों का पालन करें।",
        locationDescription: "अपने क्षेत्र का नाम दर्ज करें।",
        checkRisk: "बाढ़ का जोखिम जाँचें",
        locationTitle: "अपने क्षेत्र का बाढ़ जोखिम",
        mapTitle: "बाढ़ जोखिम मानचित्र"
    },

    ml: {
        welcome: "FloodReach-ലേക്ക് സ്വാഗതം",
        tagline: "നേരത്തെയുള്ള മുന്നറിയിപ്പ്, സുരക്ഷിതമായ നാളെ.",
        alert: "⚠️ അടിയന്തര മുന്നറിയിപ്പ്",
        message: "ഔദ്യോഗിക കാലാവസ്ഥാ മുന്നറിയിപ്പുകൾ പാലിക്കുക.",
        locationDescription: "നിങ്ങളുടെ പ്രദേശത്തിന്റെ പേര് നൽകുക.",
        checkRisk: "വെള്ളപ്പൊക്ക സാധ്യത പരിശോധിക്കുക",
        locationTitle: "നിങ്ങളുടെ പ്രദേശത്തെ വെള്ളപ്പൊക്ക സാധ്യത",
        mapTitle: "പ്രളയ സാധ്യതാ ഭൂപടം"
    },

    te: {
        welcome: "FloodReach కు స్వాగతం",
        tagline: "ముందస్తు హెచ్చరిక, సురక్షితమైన రేపు.",
        alert: "⚠️ అత్యవసర హెచ్చరిక",
        message: "అధికారిక వాతావరణ హెచ్చరికలను అనుసరించండి.",
        locationDescription: "మీ ప్రాంతం పేరును నమోదు చేయండి.",
        checkRisk: "వరద ప్రమాదాన్ని తనిఖీ చేయండి",
        locationTitle: "మీ ప్రాంతంలోని వరద ప్రమాదం",
        mapTitle: "వరద ప్రమాద పటం"
    },

    kn: {
        welcome: "FloodReach ಗೆ ಸ್ವಾಗತ",
        tagline: "ಮುಂಚಿನ ಎಚ್ಚರಿಕೆ, ಸುರಕ್ಷಿತ ನಾಳೆ.",
        alert: "⚠️ ತುರ್ತು ಎಚ್ಚರಿಕೆ",
        message: "ಅಧಿಕೃತ ಹವಾಮಾನ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಅನುಸರಿಸಿ.",
        locationDescription: "ನಿಮ್ಮ ಪ್ರದೇಶದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
        checkRisk: "ಪ್ರವಾಹದ ಅಪಾಯವನ್ನು ಪರಿಶೀಲಿಸಿ",
        locationTitle: "ನಿಮ್ಮ ಪ್ರದೇಶದ ಪ್ರವಾಹದ ಅಪಾಯ",
        mapTitle: "ಪ್ರವಾಹ ಅಪಾಯದ ನಕ್ಷೆ"
    }
};

function changeLanguage(language) {

    const text = translations[language];

    if (!text) return;

    currentLanguage = language;

    document.querySelector(".welcome h1").textContent =
        text.welcome;

    document.querySelector(".welcome p").textContent =
        text.tagline;

    document.querySelector(".alert h2").textContent =
        text.alert;

    document.querySelector(".alert p").textContent =
        text.message;

    document.querySelector(
        '[data-translate="locationDescription"]'
    ).textContent = text.locationDescription;

    document.querySelector(
        '[data-translate="locationTitle"]'
    ).textContent = "📍 " + text.locationTitle;

    document.querySelector(
        '[data-translate="mapTitle"]'
    ).textContent = "🗺️ " + text.mapTitle;

    const riskButton = document.querySelector(
        '[data-translate="checkRisk"]'
    );

    if (riskButton) {
        riskButton.textContent = text.checkRisk;
    }
}

// ==========================================
// 2. ACCESSIBILITY SETTINGS
// ==========================================

function changeTextSize(change) {

    currentTextSize += change * 2;

    currentTextSize = Math.max(
        14,
        Math.min(28, currentTextSize)
    );

    document.body.style.fontSize =
        currentTextSize + "px";
}

function resetTextSize() {

    currentTextSize = 18;

    document.body.style.fontSize = "18px";
}

function toggleContrast() {

    document.body.classList.toggle("high-contrast");
}

// ==========================================
// 3. VOICE WARNING
// ==========================================

function playWarning() {

    const warning = translations[currentLanguage].message;

    const speech = new SpeechSynthesisUtterance(warning);

    const voiceLanguages = {
        en: "en-IN",
        ta: "ta-IN",
        hi: "hi-IN",
        ml: "ml-IN",
        te: "te-IN",
        kn: "kn-IN"
    };

    speech.lang = voiceLanguages[currentLanguage];
    speech.rate = 0.85;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
}

// ==========================================
// 4. INITIALIZE ONE FLOOD MAP
// ==========================================

function initializeFloodMap(latitude = 11.0, longitude = 78.0) {

    if (!gpsMapInstance) {

        gpsMapInstance = L.map("gpsMap").setView(
            [latitude, longitude],
            7
        );

        L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                attribution: "&copy; OpenStreetMap contributors",
                maxZoom: 19
            }
        ).addTo(gpsMapInstance);

        // Flood risk legend

        floodLegendControl = L.control({
            position: "bottomright"
        });

        floodLegendControl.onAdd = function () {

            const div = L.DomUtil.create("div", "flood-legend");

            div.innerHTML = `
                <h4>Flood Risk Level</h4>
                <div>🟢 Low Risk</div>
                <div>🟡 Medium Risk</div>
                <div>🔴 High Risk</div>
            `;

            div.style.background = "white";
            div.style.padding = "12px";
            div.style.borderRadius = "8px";
            div.style.lineHeight = "1.8";
            div.style.boxShadow = "0 2px 8px rgba(0,0,0,0.2)";

            return div;
        };

        floodLegendControl.addTo(gpsMapInstance);
    }

    setTimeout(() => {
        gpsMapInstance.invalidateSize();
    }, 200);
}

// ==========================================
// 5. MOVE MAP TO SELECTED LOCATION
// ==========================================

function updateMapLocation(latitude, longitude, locationName) {
    currentMapLatitude = latitude;
currentMapLongitude = longitude;
currentMapLocationName = locationName;

    initializeFloodMap(latitude, longitude);

    const position = [latitude, longitude];

    // Automatically move map

    gpsMapInstance.flyTo(position, 14, {
        animate: true,
        duration: 1.5
    });

    // Update marker instead of creating new markers

    if (searchMarker) {

        searchMarker.setLatLng(position);

    } else {

        searchMarker = L.marker(position)
            .addTo(gpsMapInstance);
    }

    searchMarker
        .bindPopup("📍 " + locationName)
        .openPopup();

    gpsMapInstance.invalidateSize();
}

// ==========================================
// 6. FLOOD RISK CIRCLE
// ==========================================

function showRiskCircle(latitude, longitude, riskLevel) {

    initializeFloodMap(latitude, longitude);

    let circleColor;

    if (riskLevel === "LOW") {

        circleColor = "#28a745";

    } else if (riskLevel === "MEDIUM") {

        circleColor = "#ffc107";

    } else {

        circleColor = "#dc3545";
    }

    // Remove previous circle

    if (riskCircle) {

        gpsMapInstance.removeLayer(riskCircle);
    }

    // Draw new risk circle

    riskCircle = L.circle(
        [latitude, longitude],
        {
            radius: 1000,
            color: circleColor,
            fillColor: circleColor,
            fillOpacity: 0.30,
            weight: 3
        }
    ).addTo(gpsMapInstance);

    riskCircle.bindPopup(
        "Flood Risk: " + riskLevel
    );

}

// ==========================================
// 7. SEARCH ANY LOCATION
// ==========================================

async function checkFloodRisk() {

    const location = document
        .getElementById("locationInput")
        .value.trim();

    const result = document.getElementById("riskResult");

    if (!location) {
        result.textContent = "Please enter your location.";
        return;
    }

    result.textContent = "Searching location...";

    try {

        // Try the original location name first
        let searchQueries = [location];

        // If not found, try with Coimbatore details
        if (!location.toLowerCase().includes("india")) {
            searchQueries.push(
                location + ", Coimbatore, Tamil Nadu, India"
            );
        }

        let places = [];

        for (const query of searchQueries) {

            const geoURL =
                "https://nominatim.openstreetmap.org/search?" +
                "format=jsonv2&limit=5&q=" +
                encodeURIComponent(query);

            const geoResponse = await fetch(geoURL);

            if (!geoResponse.ok) {
                throw new Error("Location search failed.");
            }

            places = await geoResponse.json();

            if (places.length > 0) {
                break;
            }
        }

        if (!places.length) {
            result.textContent =
                "Location not found. Please enter the area with its district and state.";
            return;
        }

        const place = places[0];

        const latitude = Number(place.lat);
        const longitude = Number(place.lon);
        lastSearchedLatitude = latitude;
        lastSearchedLongitude = longitude;

        if (!Number.isFinite(latitude) ||
            !Number.isFinite(longitude)) {
            throw new Error("Invalid coordinates.");
        }

        const locationName = place.display_name;

        // Move the existing map
        updateMapLocation(
            latitude,
            longitude,
            locationName
        );

        // Calculate rainfall-based risk
        await calculateFloodRisk(
            latitude,
            longitude,
            locationName
        );

    } catch (error) {

        console.error(error);

        result.textContent =
            "Unable to search location. Check your internet connection.";
    }
}
// ==========================================
// 8. GET WEATHER AND CALCULATE RISK
// ==========================================

async function calculateFloodRisk(
    latitude,
    longitude,
    locationName
) {

    const result = document.getElementById("riskResult");

    result.textContent = "Getting weather and rainfall forecast...";

    try {

        const weatherURL =
            "https://api.open-meteo.com/v1/forecast?" +
            "latitude=" + latitude +
            "&longitude=" + longitude +
            "&daily=precipitation_sum,precipitation_probability_max,temperature_2m_max" +
            "&forecast_days=1" +
            "&timezone=auto";

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Weather service unavailable.");
        }

        const weather = await weatherResponse.json();

        if (!weather.daily ||
            !weather.daily.precipitation_sum ||
            weather.daily.precipitation_sum[0] === null) {

            result.textContent =
                "Weather data is unavailable for this location.";

            return;
        }

        const rainfall =
            weather.daily.precipitation_sum[0];

        const rainProbability =
            weather.daily.precipitation_probability_max[0];

        const maxTemperature =
            weather.daily.temperature_2m_max[0];

        // Rainfall-based prototype indicator

        let risk;
        let advice;
        let riskColor;

        if (rainfall >= 64.5) {

            risk = "HIGH";
            riskColor = "#dc3545";

            advice =
                "Heavy rainfall forecast. Stay alert and follow official flood warnings.";

        } else if (rainfall >= 20) {

            risk = "MEDIUM";
            riskColor = "#ffc107";

            advice =
                "Moderate rainfall forecast. Be cautious in flood-prone areas.";

        } else {

            risk = "LOW";
            riskColor = "#28a745";

            advice =
                "Lower rainfall forecast. Continue monitoring weather conditions.";
        }

        // Draw risk circle on the same map

        showRiskCircle(latitude, longitude, risk);

        // Update dashboard

        document.getElementById(
            "dashboardRainfall"
        ).textContent = rainfall + " mm";

        document.getElementById(
            "dashboardFloodRisk"
        ).textContent = risk;

        // Water level is not available from this weather API

        document.getElementById(
            "dashboardWaterLevel"
        ).textContent = "Not available";

        // Update emergency alert

        updateEmergencyAlert(risk);

        // Display result

        result.innerHTML = `
            <h3>🌊 Flood Risk Result</h3>

            <p>
                <b>Location:</b> ${locationName}
            </p>

            <div style="
                background:${riskColor};
                color:${risk === "MEDIUM" ? "#222" : "white"};
                padding:15px;
                border-radius:10px;
                text-align:center;
            ">
                <h2>${risk} RISK</h2>
            </div>

            <p>
                <b>Forecast Rainfall:</b>
                ${rainfall} mm
            </p>

            <p>
                <b>Rain Probability:</b>
                ${rainProbability ?? "Unavailable"}%
            </p>

            <p>
                <b>Maximum Temperature:</b>
                ${maxTemperature ?? "Unavailable"} °C
            </p>

            <p>${advice}</p>

            <p style="font-size:12px;color:gray;">
                This is a rainfall-based prototype indicator,
                not an official flood warning.
            </p>
        `;

    } catch (error) {

        console.error(error);

        result.textContent =
            "Unable to get weather data. Please try again.";
    }
}

// ==========================================
// 9. EMERGENCY ALERT UPDATE
// ==========================================

function updateEmergencyAlert(risk) {

    const emergencyAlert =
        document.getElementById("emergencyAlert");

    const alertTitle =
        document.getElementById("alertTitle");

    const alertMessage =
        document.getElementById("alertMessage");

    if (risk === "HIGH") {

        emergencyAlert.style.backgroundColor = "#f8d7da";
        emergencyAlert.style.borderLeft = "6px solid #dc3545";

        alertTitle.textContent =
            "🚨 HIGH FLOOD RISK ALERT";

        alertMessage.textContent =
            "Heavy rainfall is forecast. Stay alert, avoid flood-prone areas and follow official warnings.";

    } else if (risk === "MEDIUM") {

        emergencyAlert.style.backgroundColor = "#fff3cd";
        emergencyAlert.style.borderLeft = "6px solid #ffc107";

        alertTitle.textContent =
            "⚠️ MEDIUM FLOOD RISK ALERT";

        alertMessage.textContent =
            "Moderate rainfall is forecast. Be cautious near water bodies and monitor updates.";

    } else {

        emergencyAlert.style.backgroundColor = "#d1e7dd";
        emergencyAlert.style.borderLeft = "6px solid #198754";

        alertTitle.textContent =
            "✅ LOW FLOOD RISK";

        alertMessage.textContent =
            "Lower rainfall risk is indicated by the current forecast. Continue monitoring official warnings.";
    }
}

// ==========================================
// ==========================================
 // 10. DETECT MY CURRENT GPS LOCATION
 // ==========================================

function detectMyLocation() {

    const result = document.getElementById("riskResult");

    if (!navigator.geolocation) {
        result.textContent =
            "GPS is not supported by your browser.";
        return;
    }

    result.textContent =
        "📍 Detecting your actual GPS location...";

    navigator.geolocation.getCurrentPosition(

        async function(position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            lastSearchedLatitude = latitude;
            lastSearchedLongitude = longitude;

            let areaName = "Your Current Location";

            try {

                // Find nearby locality using actual GPS coordinates

                const reverseURL =
                    "https://nominatim.openstreetmap.org/reverse?" +
                    "format=jsonv2" +
                    "&lat=" + latitude +
                    "&lon=" + longitude +
                    "&zoom=14" +
                    "&addressdetails=1";

                const response = await fetch(reverseURL);

                if (!response.ok) {
                    throw new Error("Address lookup failed.");
                }

                const data = await response.json();
                const address = data.address || {};

                // Prefer the actual locality name
                areaName =
                    address.village ||
                    address.suburb ||
                    address.neighbourhood ||
                    address.hamlet ||
                    address.town ||
                    address.city_district ||
                    address.city ||
                    address.county ||
                    "Your Current Location";

                // Add district name when available
                const district =
                    address.state_district ||
                    address.county ||
                    address.city ||
                    "";

                if (
                    district &&
                    !areaName.toLowerCase().includes(
                        district.toLowerCase()
                    )
                ) {
                    areaName += ", " + district;
                }

            } catch (error) {

                console.log("Address lookup:", error);

            }

            // Display detected area in the search box

            document.getElementById("locationInput").value =
                areaName;

            // Move the SAME map to exact GPS coordinates

            updateMapLocation(
                latitude,
                longitude,
                areaName
            );

            // Calculate rainfall-based risk for GPS coordinates

            await calculateFloodRisk(
                latitude,
                longitude,
                areaName
            );

        },

        function(error) {

            if (error.code === 1) {

                result.textContent =
                    "Location permission denied. Please allow GPS access.";

            } else if (error.code === 2) {

                result.textContent =
                    "Your current location is unavailable.";

            } else {

                result.textContent =
                    "GPS request timed out. Please try again.";
            }
        },

        {
            enableHighAccuracy: true,
            maximumAge: 0,
            timeout: 20000
        }
    );
}

// ==========================================
// 11. INITIALIZE MAP WHEN PAGE LOADS
// ==========================================

document.addEventListener("DOMContentLoaded", function() {

    initializeFloodMap();

});
// ==========================================
// 12. FIND NEARBY RELIEF CENTRES
// ==========================================

async function findNearbyReliefCentres() {

    const results = document.getElementById("reliefResults");

    if (
        currentMapLatitude === null ||
        currentMapLongitude === null
    ) {
        results.textContent =
            "Please search for a location first.";
        return;
    }

    results.textContent =
        "Searching official and mapped relief-centre records...";

    reliefCentres = [];

    reliefMarkers.forEach(marker => {
        gpsMapInstance.removeLayer(marker);
    });
    reliefMarkers = [];

    try {

        // OFFICIAL COIMBATORE DISTRICT RECORD
        // Published relief-centre list (2020).
        // Current operation must be confirmed.

        const officialShelters = [
            {
                name: "Sri Jeyandra Saraswathi Maha Vidyalaya College",
                address: "182, SIHS Colony Road, Singanallur, Coimbatore, Tamil Nadu 641005, India",
                capacity: 1000,
                source: "Coimbatore District official relief-centre list (2020)",
                status: "Historical listing - confirm current availability"
            }
        ];

        // Geocode official shelter addresses

        for (const shelter of officialShelters) {

            const url =
                "https://nominatim.openstreetmap.org/search?" +
                "format=json&limit=1&q=" +
                encodeURIComponent(shelter.address);

            const response = await fetch(url);

            if (!response.ok) continue;

            const places = await response.json();

            if (!places.length) continue;

            const latitude = Number(places[0].lat);
            const longitude = Number(places[0].lon);

            const distance = getDistanceKm(
                currentMapLatitude,
                currentMapLongitude,
                latitude,
                longitude
            );

            if (distance <= 10) {
                reliefCentres.push({
                    ...shelter,
                    latitude,
                    longitude,
                    distance,
                    type: "Officially listed relief centre"
                });
            }
        }

        // SEARCH OPENSTREETMAP FOR ADDITIONAL FACILITIES

        const query = `
        [out:json][timeout:25];
        (
          nwr(around:10000,${currentMapLatitude},${currentMapLongitude})
            ["emergency"="shelter"];

          nwr(around:10000,${currentMapLatitude},${currentMapLongitude})
            ["emergency"="assembly_point"];

          nwr(around:10000,${currentMapLatitude},${currentMapLongitude})
            ["amenity"="shelter"];

          nwr(around:10000,${currentMapLatitude},${currentMapLongitude})
            ["social_facility"="shelter"];

          nwr(around:10000,${currentMapLatitude},${currentMapLongitude})
            ["emergency:social_facility"="shelter"];
        );
        out center tags;
        `;

        const osmResponse = await fetch(
            "https://overpass-api.de/api/interpreter",
            {
                method: "POST",
                headers: {
                    "Content-Type":
                        "application/x-www-form-urlencoded"
                },
                body: "data=" + encodeURIComponent(query)
            }
        );

        if (osmResponse.ok) {

            const osmData = await osmResponse.json();

            osmData.elements.forEach(place => {

                const latitude =
                    Number(place.lat ?? place.center?.lat);

                const longitude =
                    Number(place.lon ?? place.center?.lon);

                if (
                    !Number.isFinite(latitude) ||
                    !Number.isFinite(longitude)
                ) return;

                const name =
                    place.tags?.name ||
                    "nearyby safer place"

                // Avoid adding the same location twice

                const duplicate = reliefCentres.some(existing =>
                    getDistanceKm(
                        existing.latitude,
                        existing.longitude,
                        latitude,
                        longitude
                    ) < 0.1
                );

                if (!duplicate) {

                    reliefCentres.push({
                        name,
                        latitude,
                        longitude,
                        distance: getDistanceKm(
                            currentMapLatitude,
                            currentMapLongitude,
                            latitude,
                            longitude
                        ),
                        type: "OpenStreetMap mapped facility",
                        source: "OpenStreetMap",
                        status: "Confirm whether it is operating as a relief centre"
                    });
                }
            });
        }

        if (reliefCentres.length === 0) {

            results.textContent =
                "No relief centres were found in the available records within 10 km. Contact the district disaster-control room at 1077 for current information.";

            return;
        }

        // SHOW CENTRES ON THE EXISTING MAP

        reliefCentres.forEach(centre => {

            const marker = L.marker([
                centre.latitude,
                centre.longitude
            ]).addTo(gpsMapInstance);

            marker.bindPopup(
                "<b>" + escapeReliefText(centre.name) +
                "</b><br>" +
                escapeReliefText(centre.type)
            );

            reliefMarkers.push(marker);
        });

        // SHOW CENTRE DETAILS

        results.innerHTML = "";

        const heading = document.createElement("h3");
        heading.textContent =
            "Relief Centres near " + currentMapLocationName;

        results.appendChild(heading);

        reliefCentres.forEach((centre, index) => {

            const card = document.createElement("div");
            card.className = "card";

            const name = document.createElement("h3");
            name.textContent = "🏥 " + centre.name;

            const distance = document.createElement("p");
            distance.textContent =
                "Distance: " + centre.distance.toFixed(2) + " km";

            const type = document.createElement("p");
            type.textContent = centre.type;

            const source = document.createElement("p");
            source.textContent = "Source: " + centre.source;

            const status = document.createElement("p");
            status.textContent = centre.status;

            const routeButton = document.createElement("button");
            routeButton.textContent = "Show Road Route";
            routeButton.onclick = () =>
                showRouteToReliefCentre(index);

            card.append(
                name,
                distance,
                type,
                source,
                status,
                routeButton
            );

            results.appendChild(card);
        });

        // Fit all markers into the map

        const bounds = L.featureGroup([
            ...reliefMarkers
        ]);

        if (searchMarker) {
            bounds.addLayer(searchMarker);
        }

        gpsMapInstance.fitBounds(
            bounds.getBounds().pad(0.15)
        );

    } catch (error) {

        console.error(error);

        results.textContent =
            "Unable to retrieve relief-centre records. Please try again later.";
    }
}


// DISTANCE BETWEEN TWO LOCATIONS

function getDistanceKm(lat1, lon1, lat2, lon2) {

    const earthRadius = 6371;

    const toRadians = degrees =>
        degrees * Math.PI / 180;

    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRadians(lat1)) *
        Math.cos(toRadians(lat2)) *
        Math.sin(dLon / 2) ** 2;

    return earthRadius * 2 *
        Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
      

// ==========================================
// 13. SHOW ROAD ROUTE TO A RELIEF CENTRE
// ==========================================

async function showRouteToReliefCentre(index) {

    const results = document.getElementById("reliefResults");
    const centre = reliefCentres[index];

    if (!centre) return;

    results.insertAdjacentHTML(
        "beforeend",
        "<p>Finding a road route...</p>"
    );

    try {

        const routeURL =
            "https://router.project-osrm.org/route/v1/driving/" +
            currentMapLongitude + "," + currentMapLatitude +
            ";" +
            centre.longitude + "," + centre.latitude +
            "?overview=full&geometries=geojson&steps=true";

        const response = await fetch(routeURL);

        if (!response.ok) {
            throw new Error("Route service unavailable.");
        }

        const data = await response.json();

        if (
            data.code !== "Ok" ||
            !data.routes ||
            data.routes.length === 0
        ) {
            throw new Error("No road route found.");
        }

        const route = data.routes[0];

        // Remove the previous route

        if (reliefRouteLayer) {
            gpsMapInstance.removeLayer(reliefRouteLayer);
        }

        // Draw the road route on the same map

        reliefRouteLayer = L.geoJSON(
            route.geometry,
            {
                style: {
                    color: "#1769aa",
                    weight: 6,
                    opacity: 0.85
                }
            }
        ).addTo(gpsMapInstance);

        gpsMapInstance.fitBounds(
            reliefRouteLayer.getBounds(),
            { padding: [30, 30] }
        );

        const distanceKm =
            (route.distance / 1000).toFixed(2);

        const durationMinutes =
            Math.round(route.duration / 60);

        const routeInfo = document.createElement("div");
        routeInfo.className = "card";

        const title = document.createElement("h3");
        title.textContent = "🛣️ Road Route";

        const destination = document.createElement("p");
        destination.textContent =
            "Destination: " + centre.name;

        const distance = document.createElement("p");
        distance.textContent =
            "Road distance: " + distanceKm + " km";

        const duration = document.createElement("p");
        duration.textContent =
            "Estimated travel time: " + durationMinutes + " minutes";

        const warning = document.createElement("p");
        warning.textContent =
            "Important: This is a road route, not a verified flood-safe route. Road closures, waterlogging and current conditions are not checked. Follow official evacuation instructions.";

        routeInfo.append(
            title,
            destination,
            distance,
            duration,
            warning
        );

        results.appendChild(routeInfo);

    } catch (error) {

        console.error(error);

        const message = document.createElement("p");
        message.textContent =
            "Could not calculate a road route. Please try again later.";

        results.appendChild(message);
    }
}


// ==========================================
// 14. SAFE TEXT DISPLAY
// ==========================================

function escapeReliefText(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}
// ==========================================
// 12. FIND NEARBY HOSPITALS, CHURCHES & SCHOOLS
// ==========================================

let nearbyPlacesLayer = null;

// Store the last searched coordinates
let lastSearchedLatitude = null;
let lastSearchedLongitude = null;

async function findNearbyPlaces() {

    const output = document.getElementById("nearbyPlacesResult");

    if (
        lastSearchedLatitude === null ||
        lastSearchedLongitude === null
    ) {
        output.textContent =
            "Please search a location or detect your GPS location first.";
        return;
    }

    output.textContent = "Searching nearby hospitals, churches and schools...";

    const lat = lastSearchedLatitude;
    const lon = lastSearchedLongitude;

    const query = `
        [out:json][timeout:25];

        (
            nwr(around:10000,${lat},${lon})["amenity"="hospital"];

            nwr(around:10000,${lat},${lon})
                ["amenity"="place_of_worship"]
                ["religion"="christian"];

            nwr(around:10000,${lat},${lon})["amenity"="school"];
        );

        out center tags;
    `;

    try {

        const response = await fetch(
            "https://overpass-api.de/api/interpreter",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: "data=" + encodeURIComponent(query)
            }
        );

        if (!response.ok) {
            throw new Error("Nearby places service unavailable.");
        }

        const data = await response.json();

        const places = data.elements || [];

        if (nearbyPlacesLayer) {
            gpsMapInstance.removeLayer(nearbyPlacesLayer);
        }

        nearbyPlacesLayer = L.layerGroup().addTo(gpsMapInstance);

        const categories = [
            {
                name: "Hospitals",
                icon: "🏥",
                filter: place =>
                    place.tags.amenity === "hospital"
            },
            {
                name: "Churches",
                icon: "⛪",
                filter: place =>
                    place.tags.amenity === "place_of_worship" &&
                    place.tags.religion === "christian"
            },
            {
                name: "Schools",
                icon: "🏫",
                filter: place =>
                    place.tags.amenity === "school"
            }
        ];

        output.innerHTML = "";

        let totalFound = 0;

        categories.forEach(category => {

            const heading = document.createElement("h3");
            heading.textContent = category.icon + " " + category.name;
            output.appendChild(heading);

            const categoryPlaces = places.filter(category.filter);

            if (categoryPlaces.length === 0) {

                const empty = document.createElement("p");
                empty.textContent = "No mapped places found in this category.";
                output.appendChild(empty);
                return;
            }

            categoryPlaces.forEach(place => {

                const tags = place.tags || {};

                const name =
                    tags.name ||
                    tags["name:en"] ||
                    "Name not available";

                const latitude = Number(
                    place.lat ?? place.center?.lat
                );

                const longitude = Number(
                    place.lon ?? place.center?.lon
                );

                if (
                    !Number.isFinite(latitude) ||
                    !Number.isFinite(longitude)
                ) return;

                totalFound++;

                const marker = L.marker([latitude, longitude])
                    .addTo(nearbyPlacesLayer);

                marker.bindPopup(
                    category.icon + " " + name
                );

                const card = document.createElement("div");
                card.className = "nearby-place-card";

                const placeName = document.createElement("strong");
                placeName.textContent = category.icon + " " + name;

                const address = document.createElement("p");

                address.textContent = [
                    tags["addr:street"],
                    tags["addr:suburb"],
                    tags["addr:city"]
                ].filter(Boolean).join(", ") || "Address not available";

                const showButton = document.createElement("button");
                showButton.textContent = "Show on Map";

                showButton.addEventListener("click", () => {
                    gpsMapInstance.flyTo(
                        [latitude, longitude],
                        16
                    );
                    marker.openPopup();
                });

                const directions = document.createElement("a");

                directions.href =
                    "https://www.google.com/maps/dir/?api=1&destination=" +
                    latitude + "," + longitude;

                directions.target = "_blank";
                directions.rel = "noopener noreferrer";
                directions.textContent = "Get Directions";

                card.appendChild(placeName);
                card.appendChild(address);
                card.appendChild(showButton);
                card.appendChild(document.createTextNode(" "));
                card.appendChild(directions);

                output.appendChild(card);
            });
        });

        if (totalFound === 0) {
            const message = document.createElement("p");
            message.textContent =
                "No mapped hospitals, churches or schools were found within 10 km.";
            output.appendChild(message);
        }

        const note = document.createElement("p");
        note.textContent =
            "Data provided by OpenStreetMap. Please verify details before travelling.";
        output.appendChild(note);

    } catch (error) {

        console.error(error);

        output.textContent =
            "Unable to load nearby places. Please try again later.";
    }
}
// ==========================================
// FLOODREACH RESCUE REQUEST SYSTEM
// ==========================================

let rescueLatitude = null;
let rescueLongitude = null;

// GET GPS LOCATION

function getRescueGPS() {

    const status =
        document.getElementById("rescueGPSStatus");

    if (!navigator.geolocation) {
        status.textContent = "GPS is not supported.";
        return;
    }

    status.textContent = "Getting GPS location...";

    navigator.geolocation.getCurrentPosition(
        position => {

            rescueLatitude = position.coords.latitude;
            rescueLongitude = position.coords.longitude;

            status.textContent =
                "GPS location captured successfully.";

            document.getElementById("rescueLocation").value =
                rescueLatitude.toFixed(6) + ", " +
                rescueLongitude.toFixed(6);
        },
        error => {
            status.textContent =
                "GPS unavailable. Please enter your location manually.";
        },
        {
            enableHighAccuracy: true,
            timeout: 15000
        }
    );
}


// SUBMIT RESCUE REQUEST

document.getElementById("rescueForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const result =
            document.getElementById("rescueResult");

        const request = {

            requestId:
                "FR-" + Date.now(),

            name:
                document.getElementById("rescueName").value.trim(),

            phone:
                document.getElementById("rescuePhone").value.trim(),

            emergencyType:
                document.getElementById("rescueType").value,

            people:
                Number(document.getElementById("rescuePeople").value),

            location:
                document.getElementById("rescueLocation").value.trim(),

            latitude: rescueLatitude,
            longitude: rescueLongitude,

            description:
                document.getElementById("rescueDescription").value.trim(),

            status: "Pending",

            submittedAt: new Date().toISOString()
        };

        if (!request.name || !request.phone ||
            !request.location || !request.description ||
            !Number.isInteger(request.people) ||
            request.people < 1) {

            result.textContent =
                "Please complete all fields correctly.";
            return;
        }

        result.textContent = "Submitting request...";

        try {

            // Send to your configured secure backend
            // This endpoint must be implemented before use.

            const response = await fetch(
                "YOUR_SECURE_BACKEND_ENDPOINT/rescue-requests",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(request)
                }
            );

            if (!response.ok) {
                throw new Error("Request submission failed.");
            }

            const savedRequest = await response.json();

            result.innerHTML = `
                <h3>Rescue Request Submitted</h3>
                <p>Request ID: ${escapeReliefText(savedRequest.requestId || request.requestId)}</p>
                <p>Status: Awaiting confirmation</p>
                <p>Please contact 112 directly if immediate assistance is needed.</p>
            `;

            document.getElementById("rescueForm").reset();

        } catch (error) {

            console.error(error);

            result.textContent =
                "Request could not be sent. Please call 112 for immediate assistance. No rescue team notification has been confirmed.";
        }
    });
    /* =====================================
   FLOODREACH FORECAST OUTLOOK
===================================== */

let floodForecastData = [];
let selectedForecastDays = 7;

async function getForecast() {

    const location = document.getElementById("forecastLocation").value.trim();
    const status = document.getElementById("forecastStatus");
    const result = document.getElementById("forecastResult");

    if (!location) {
        status.textContent = "Please enter a location.";
        return;
    }

    status.textContent = "Loading forecast...";
    result.innerHTML = "";

    try {

        // Step 1: Find location coordinates
        const geoURL =
            "https://geocoding-api.open-meteo.com/v1/search?name=" +
            encodeURIComponent(location) +
            "&count=1&language=en&format=json";

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("See in check risk.it will predict before the days you chose");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            status.textContent = "See in check risk.it will predict before the days you chose";
            return;
        }

        const place = geoData.results[0];

        // Step 2: Get 14-day weather forecast
        const weatherURL =
            "https://api.open-meteo.com/v1/forecast?latitude=" +
            place.latitude +
            "&longitude=" +
            place.longitude +
            "&daily=precipitation_sum,weather_code" +
            "&forecast_days=14&timezone=auto";

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Weather service unavailable.");
        }

        const weatherData = await weatherResponse.json();

        if (!weatherData.daily || !weatherData.daily.time) {
            throw new Error("Forecast data unavailable.");
        }

        floodForecastData = weatherData.daily.time.map((date, index) => ({
            date: date,
            rainfall: weatherData.daily.precipitation_sum[index],
            code: weatherData.daily.weather_code[index]
        }));

        selectedForecastDays = 7;

        status.textContent =
            "Forecast for " + place.name +
            (place.country ? ", " + place.country : "");

        displayForecast();

    } catch (error) {

        console.error("Forecast error:", error);

        status.textContent =
            "See in check risk.it will predict before the days you chose";

    }
}


/* Select forecast duration */

function showForecastPeriod(days) {

    if (floodForecastData.length === 0) {
        document.getElementById("forecastStatus").textContent =
            "Please check a location first.";
        return;
    }

    selectedForecastDays = days;
    displayForecast();
}


/* Display rainfall information */

function displayForecast() {

    const result = document.getElementById("forecastResult");

    result.innerHTML = "";

    const selectedData =
        floodForecastData.slice(0, selectedForecastDays);

    selectedData.forEach((day, index) => {

        const rainfall = day.rainfall;

        let rainfallStatus = "Low rainfall indicator";

        if (rainfall === null || rainfall === undefined) {
            rainfallStatus = "Rainfall data unavailable";
        } else if (rainfall >= 64.5) {
            rainfallStatus = "High rainfall indicator";
        } else if (rainfall >= 20) {
            rainfallStatus = "Moderate rainfall indicator";
        }

        const card = document.createElement("div");
        card.className = "forecast-day";

        const heading = document.createElement("h3");
        heading.textContent =
            new Date(day.date + "T12:00:00").toLocaleDateString(
                "en-IN",
                {
                    weekday: "long",
                    day: "numeric",
                    month: "short"
                }
            );

        const rainfallText = document.createElement("p");
        rainfallText.textContent =
            "Expected rainfall: " +
            (rainfall === null || rainfall === undefined
                ? "Unavailable"
                : rainfall + " mm");

        const indicator = document.createElement("p");
        indicator.textContent = rainfallStatus;

        const dayNumber = document.createElement("small");
        dayNumber.textContent = "Forecast day " + (index + 1);

        card.appendChild(dayNumber);
        card.appendChild(heading);
        card.appendChild(rainfallText);
        card.appendChild(indicator);

        result.appendChild(card);

    });

}


/* =====================================
   ASK QUESTIONS - COMMON QUESTIONS
===================================== */

const floodReachAnswers = {

    what:
        "FloodReach is a flood risk forecasting and early warning platform that provides weather information, location-based risk indicators, maps and emergency resources.",

    forecast:
        "FloodReach uses weather forecast information from Open-Meteo to display expected rainfall. It provides a 14-day weather outlook, but this is not a confirmed flood prediction.",

    location:
        "Enter your city or location in the location checker. You can also use the GPS feature and allow browser location permission.",

    map:
        "FloodReach uses Leaflet.js and OpenStreetMap to display interactive map information.",

    hospital:
        "Use the nearby places feature to search for mapped hospitals, schools and other facilities around your selected location. Map data may be incomplete.",

    rescue:
        "Open the rescue request section, enter the required details and submit the form. A real rescue team is notified only when an authorised backend and notification connection are configured. For emergencies in India, call 112.",

    language:
        "FloodReach is designed with multilingual support. Select an available language from the website language selector. Translation availability depends on the languages configured in the website.",

    reliable:
        "Weather forecasts are estimates, not guarantees. Forecast confidence can decrease over longer periods. Always follow official government and disaster-management warnings."

};


function answerCommonQuestion() {

    const selected =
        document.getElementById("commonQuestion").value;

    const answer =
        document.getElementById("commonAnswer");

    answer.textContent =
        floodReachAnswers[selected] ||
        "Please select a question to view its answer.";

}


/* =====================================
   ASK YOUR OWN QUESTION
===================================== */

function submitVisitorQuestion() {

    const question =
        document.getElementById("visitorQuestion")
        .value.trim();

    const status =
        document.getElementById("questionStatus");

    if (!question) {
        status.textContent = "Please type your question.";
        return;
    }

    const q = question.toLowerCase();

    let answer =
        "Thank you for your question. This question is not covered by our current automatic answers. Please check the Help Centre or contact the FloodReach website administrator.";

    if (q.includes("language") || q.includes("translate")) {
        answer = floodReachAnswers.language;
    }
    else if (q.includes("forecast") || q.includes("rain") ||
             q.includes("days") || q.includes("predict")) {
        answer = floodReachAnswers.forecast;
    }
    else if (q.includes("hospital") || q.includes("school")) {
        answer = floodReachAnswers.hospital;
    }
    else if (q.includes("rescue") || q.includes("emergency")) {
        answer = floodReachAnswers.rescue;
    }
    else if (q.includes("gps") || q.includes("location")) {
        answer = floodReachAnswers.location;
    }
    else if (q.includes("map")) {
        answer = floodReachAnswers.map;
    }
    else if (q.includes("about") || q.includes("what is floodreach")) {
        answer = floodReachAnswers.what;
    }
    else if (q.includes("accurate") || q.includes("reliable")) {
        answer = floodReachAnswers.reliable;
    }

    const answerBox = document.getElementById("commonAnswer");

    answerBox.textContent = answer;

    status.textContent =
        "Your question has been answered using the available information above.";

    document.getElementById("visitorQuestion").value = "";

}