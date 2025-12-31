var typed = new Typed("#typed-name", {
  strings: ["Ansh Saini"],
  typeSpeed: 100,
  backSpeed: 300,
  loop: true,
  startDelay: 300,
  backDelay: 500,
});
// Particle Background
particlesJS("particles-js", {
  particles: {
    number: { value: 50 },
    size: { value: 3 },
    color: { value: "#7a00ff" },
    line_linked: {
      enable: true,
      color: "#00eaff",
    },
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: { enable: true, mode: "repulse" },
    },
  },
});
