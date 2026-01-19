const universe = document.getElementById("universe");
const infoBox = document.getElementById("infoBox");

// 🌌 Create Starfield
for (let i = 0; i < 100; i++) {
  const star = document.createElement("div");
  star.classList.add("star");
  const size = Math.random() * 2;
  star.style.width = size + "px";
  star.style.height = size + "px";
  star.style.top = Math.random() * 100 + "%";
  star.style.left = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 2 + "s";
  document.body.appendChild(star);
}

// 🪐 Planet Data
const planets = [
  { name: "Mercury", color: "gray", size: 12, orbit: 90, speed: 0.03, desc: "Closest to the Sun." },
  { name: "Venus", color: "#d4b15f", size: 20, orbit: 140, speed: 0.02, desc: "Hot, bright, Earth's twin." },
  { name: "Earth", color: "#00aaff", size: 25, orbit: 190, speed: 0.015, desc: "Our home planet." },
  { name: "Mars", color: "#c1440e", size: 18, orbit: 240, speed: 0.013, desc: "The red planet." },
  { name: "Jupiter", color: "#d0924f", size: 40, orbit: 320, speed: 0.009, desc: "Largest gas giant." }
];

// 🌀 Create Planets + Orbits
planets.forEach(p => {
  const orbit = document.createElement("div");
  orbit.classList.add("orbit");
  orbit.style.width = p.orbit * 2 + "px";
  orbit.style.height = p.orbit * 2 + "px";
  universe.appendChild(orbit);

  const planet = document.createElement("div");
  planet.classList.add("planet");
  planet.style.width = p.size + "px";
  planet.style.height = p.size + "px";
  planet.style.background = p.color;
  planet.dataset.name = p.name;
  planet.dataset.desc = p.desc;
  universe.appendChild(planet);
  p.el = planet;
});

// 🧭 Orbit Animation
function animate() {
  planets.forEach(p => {
    if (!p.angle) p.angle = Math.random() * Math.PI * 2;
    p.angle += p.speed;
    const x = Math.cos(p.angle) * p.orbit + 350 - p.size / 2;
    const y = Math.sin(p.angle) * p.orbit + 350 - p.size / 2;
    p.el.style.transform = `translate(${x}px, ${y}px)`;
  });
  requestAnimationFrame(animate);
}
animate();

// ℹ️ Info Box
planets.forEach(p => {
  p.el.addEventListener("mouseenter", () => {
    infoBox.innerHTML = `<strong>${p.name}</strong><br>${p.desc}`;
    infoBox.classList.add("active");
  });
  p.el.addEventListener("mouseleave", () => {
    infoBox.classList.remove("active");
  });
});
