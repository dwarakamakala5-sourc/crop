let map, marker;

const translations = {
  en: {
    "header-title": "Farm Diagnostic Pro",
    "header-sub": "Precision AI analysis based on satellite soil mapping.",
    "label-soil": "Soil Type",
    "btn-analyze": "Analyze Field",
    "gauge-rain": "Rainfall",
    "gauge-soil": "Soil Health",
    "results-title": "AI Recommendations",
    "results-empty": "Select location and analyze.",
    "footer-desc": "Empowering farmers with AI-driven satellite insights.",
    "footer-copy": "© 2024 AgroSmart AI"
  },
  te: {
    "header-title": "ఫార్మ్ డయాగ్నోస్టిక్ ప్రో",
    "label-soil": "నేల రకం",
    "btn-analyze": "విశ్లేషించు",
    "gauge-rain": "వర్షపాతం",
    "gauge-soil": "నేల ఆరోగ్యం",
    "results-title": "AI పంట సిఫార్సులు",
    "results-empty": "స్థానాన్ని ఎంచుకుని విశ్లేషించండి.",
    "footer-desc": "రైతులకు AI ఆధారిత సహాయం.",
    "footer-copy": "© 2024 ఆగ్రోస్మార్ట్ AI"
  },
  hi: {
    "label-soil": "मिट्टी प्रकार",
    "btn-analyze": "विश्लेषण करें",
    "footer-desc": "AI आधारित किसान सहायता",
    "footer-copy": "© 2024 एग्रोस्मार्ट AI"
  }
};

document.getElementById("langSwitcher").addEventListener("change", e => {
  const lang = e.target.value;
  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.dataset.key;
    if (translations[lang][key]) el.innerText = translations[lang][key];
  });
});

document.addEventListener("DOMContentLoaded", () => {
  map = L.map("map").setView([17.385, 78.4867], 13);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);
  marker = L.marker([17.385, 78.4867]).addTo(map);

  map.on("click", e => {
    marker.setLatLng(e.latlng);
    document.getElementById("coords").innerText =
      e.latlng.lat.toFixed(4) + ", " + e.latlng.lng.toFixed(4);

    document.getElementById("rainText").innerText =
      Math.floor(Math.random() * 50 + 30) + "%";
    document.getElementById("healthText").innerText =
      Math.floor(Math.random() * 20 + 75) + "%";
  });
});

function runDiagnostic() {
  const grid = document.getElementById("resultsGrid");
  grid.innerHTML = `
    <div class="card text-center">
      🌾 Rice<br>High Yield
    </div>
    <div class="card text-center">
      🌻 Sunflower<br>Medium Yield
    </div>
    <div class="card text-center">
      🌽 Maize<br>High Profit
    </div>
  `;
}
