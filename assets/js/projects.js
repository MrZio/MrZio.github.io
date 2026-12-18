// 1. DATA: to add a project, just add an object to this list.
const projects = [
  {
    title: "Graffiti VR",
    description: "Virtual-reality graffiti sandbox for Meta Quest: spray can, marker, roller and eraser paint directly onto the textures of a rooftop scene, with teleportation and two-hand grab & scale.",
    tags: ["Unity 6", "C#", "URP", "XR Interaction Toolkit", "Meta Quest"],
    link: "https://github.com/MrZio/Graffiti-VR"
  },
  {
    title: "Thesis: XR medical application",
    description: "Magic Leap 2 app with on-device face recognition to identify patients and an interactive clinical dashboard for health records and pathology data.",
    tags: ["Unity", "C#", "Magic Leap 2", "Unity Sentis", "ArcFace ONNX"],
    link: "https://github.com/MrZio/Magic-Leap-2-XR-Application-"
  },
  {
    title: "Scalable Rendering",
    description: "Tile-based virtual-museum renderer that keeps an interactive frame rate on high-resolution models: offline LOD generation (vertex clustering, QEM) and a greedy LOD selector under a per-frame triangle budget.",
    tags: ["C++", "OpenGL", "GLSL"],
    link: "https://github.com/MrZio/Scalable-Rendering-Project"
  },
  {
    title: "Procedural Planets",
    description: "Real-time procedural planet generator: cubed-sphere meshes, layered 3D noise, atmospheric scattering and dynamic LOD.",
    tags: ["Unity", "C#", "Shaders"],
    link: "https://github.com/MrZio/Procedural-planets"
  },
  {
    title: "SMDE: queue simulation",
    description: "Event-driven queue simulator (Kendall notation) in Python, with a pseudo-random generator validated in R through statistical tests and an independent GPSS model for cross-validation.",
    tags: ["Python", "R", "GPSS"],
    link: "https://github.com/MrZio/SMDE-Simulation"
  },
  {
    title: "AMMM: optimization",
    description: "Course project for Algorithmic Methods for Mathematical Models: CPLEX model plus greedy, local search and GRASP heuristics.",
    tags: ["Python", "CPLEX", "Heuristics"],
    link: "https://github.com/MrZio/AMMM_courseProject"
  }
];

// 2. RENDERING: turns ONE project into a card.
// textContent (not innerHTML): text stays text and is never parsed as HTML.
function createCard(p) {
  const card = document.createElement("article");
  card.className = "project-card";

  const title = document.createElement("h3");
  title.textContent = p.title;

  const text = document.createElement("p");
  text.textContent = p.description;

  const tags = document.createElement("ul");
  tags.className = "project-tags";
  p.tags.forEach(function (name) {
    const li = document.createElement("li");
    li.textContent = name;
    tags.append(li);
  });

  const link = document.createElement("a");
  link.href = p.link;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "View the code →";

  card.append(title, text, tags, link);
  return card;
}

// 3. WIRING: one card per project, inside the grid.
document.getElementById("project-grid").append(...projects.map(createCard));
