const map = L.map("map").setView([35, 80], 3);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);

const cities = [
  { name: "Lijiang", key: "lijiang", coords: [26.87, 100.23] },
  { name: "Chongqing", key: "chongqing", coords: [29.56, 106.55] },
  { name: "Shanghai", key: "shanghai", coords: [31.23, 121.47] },
  { name: "Vienna", key: "vienna", coords: [48.20, 16.37] },
  { name: "Leuven", key: "leuven", coords: [50.87, 4.70] },
  { name: "Zhangjiajie", key: "zhangjiajie", coords: [29.12, 110.48] }
];

const photos = [
  "lijiang1.JPG",
  "chongqing1.JPG",
  "shanghai1.JPG",
  "vienna1.JPG",
  "leuven1.JPG",
  "zhangjiajie1.JPG"
];

function clean(name) {
  return name.toLowerCase().replace(/[0-9]/g, "");
}

cities.forEach(city => {

  const icon = L.divIcon({
    className: "custom-city-marker",
    html: `
      <div class="city-pin">
        <div class="pin-heart">💗</div>
        <div class="pin-name">${city.name}</div>
      </div>
    `,
    iconSize: [100, 40],
    iconAnchor: [50, 20]
  });

  const marker = L.marker(city.coords, { icon }).addTo(map);

  marker.on("click", () => {
    const cityPhotos = photos.filter(p => clean(p).includes(city.key));

    const images = cityPhotos.map(p =>
      `<img src="photos/${p}">`
    ).join("");

    document.body.insertAdjacentHTML("beforeend", `
      <div class="notebook-overlay">
        <div class="notebook-page">
          <button class="close-note" onclick="this.parentElement.parentElement.remove()">×</button>
          <h2>${city.name} 💕</h2>
          <div class="notebook-photos">
            ${images || "<p>No photos yet</p>"}
          </div>
        </div>
      </div>
    `);
  });
});

window.onload = () => {
  setTimeout(() => {
    document.getElementById("loading-screen").style.display = "none";
  }, 2500);
};