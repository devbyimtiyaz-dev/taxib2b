const routesData = [
  { route: "Delhi to Haridwar", time: "5–6 hours", distance: "225 km", tag: "Top Booked" },
  { route: "Delhi to Agra", time: "3–4 hours", distance: "233 km", tag: "Popular" },
  { route: "Delhi to Jaipur", time: "5–6 hours", distance: "281 km", tag: "High Demand" },
  { route: "Delhi to Chandigarh", time: "4–5 hours", distance: "252 km", tag: "Frequent" },
  { route: "Mumbai to Pune", time: "3–4 hours", distance: "149 km", tag: "Business Route" },
  { route: "Bangalore to Mysore", time: "3 hours", distance: "145 km", tag: "Fast Route" },
  { route: "Delhi to Manali", time: "12–13 hours", distance: "540 km", tag: "Tourist Route" },
  { route: "Mumbai to Nashik", time: "4–5 hours", distance: "166 km", tag: "Weekend Route" },
  { route: "Chennai to Pondicherry", time: "3–4 hours", distance: "151 km", tag: "Popular" },
  { route: "Ahmedabad to Udaipur", time: "5–6 hours", distance: "260 km", tag: "High Demand" }
];

let currentIndex = 0;
const perLoad = 6;
const container = document.getElementById("routesContainer");
const loadMoreBtn = document.getElementById("loadMoreBtn");

function renderRoutes() {
  const slice = routesData.slice(currentIndex, currentIndex + perLoad);

  slice.forEach(item => {
    container.innerHTML += `
      <div class="col-lg-4 col-md-6">
        <div class="route-card">
          <div class="route-header">
            <div class="icon"><i class="bi bi-geo-alt"></i></div>
            <div>
              <h5>${item.route}</h5>
              <div class="meta"><i class="bi bi-clock"></i> ${item.time}</div>
            </div>
            <span class="distance">${item.distance}</span>
          </div>

          <div class="route-info">
            Verified vendors available for this intercity route with multiple vehicle options.
          </div>

          <div class="route-footer">
            <span class="tag">${item.tag}</span>
            <a href="../mumbai-to-pune.html" class="cta">View Details <i class="bi bi-arrow-right"></i></a>
          </div>
        </div>
      </div>
    `;
  });

  currentIndex += perLoad;

  if (currentIndex >= routesData.length) {
    loadMoreBtn.style.display = "none";
  }
}

// Initial load
renderRoutes();

// Load more click
loadMoreBtn.addEventListener("click", renderRoutes);
