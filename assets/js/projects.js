// 1. I DATI: per aggiungere un progetto basta aggiungere un oggetto a questa lista.
const progetti = [
  {
    titolo: "Graffiti VR",
    descrizione: "Sandbox di graffiti in realtà virtuale per Meta Quest: spray, pennarello, rullo e gomma dipingono direttamente sulle texture di un tetto, con teletrasporto e presa a due mani.",
    tag: ["Unity 6", "C#", "URP", "XR Interaction Toolkit", "Meta Quest"],
    link: "https://github.com/MrZio/Graffiti-VR"
  },
  {
    titolo: "Tesi: applicazione XR medica",
    descrizione: "App per Magic Leap 2 con riconoscimento facciale on-device per identificare il paziente e una dashboard clinica interattiva con cartelle e dati di patologia.",
    tag: ["Unity", "C#", "Magic Leap 2", "Unity Sentis", "ArcFace ONNX"],
    link: "https://github.com/MrZio/Magic-Leap-2-XR-Application-"
  },
  {
    titolo: "Scalable Rendering",
    descrizione: "Renderer a tile per un museo virtuale che mantiene un frame rate interattivo su modelli ad alta risoluzione: LOD offline (clustering, QEM) e selezione greedy con budget di triangoli per frame.",
    tag: ["C++", "OpenGL", "GLSL"],
    link: "https://github.com/MrZio/Scalable-Rendering-Project"
  },
  {
    titolo: "Procedural Planets",
    descrizione: "Generatore real-time di pianeti procedurali: cubed sphere, rumore 3D a più strati, simulazione dell'atmosfera e LOD dinamico.",
    tag: ["Unity", "C#", "Shader"],
    link: "https://github.com/MrZio/Procedural-planets"
  },
  {
    titolo: "SMDE: simulazione di code",
    descrizione: "Simulatore a eventi discreti di code (notazione di Kendall) in Python, con generatore pseudo-casuale validato in R con test statistici e un modello GPSS indipendente.",
    tag: ["Python", "R", "GPSS"],
    link: "https://github.com/MrZio/SMDE-Simulation"
  },
  {
    titolo: "AMMM: ottimizzazione",
    descrizione: "Progetto del corso Algorithmic Methods for Mathematical Models: modello CPLEX ed euristiche greedy, local search e GRASP.",
    tag: ["Python", "CPLEX", "Euristiche"],
    link: "https://github.com/MrZio/AMMM_courseProject"
  }
];

// 2. LA GRAFICA: trasforma UN progetto in una scheda.
// Uso textContent (non innerHTML): il testo resta testo e non viene mai letto come HTML.
function creaScheda(p) {
  const scheda = document.createElement("article");
  scheda.className = "project-card";

  const titolo = document.createElement("h3");
  titolo.textContent = p.titolo;

  const testo = document.createElement("p");
  testo.textContent = p.descrizione;

  const tag = document.createElement("ul");
  tag.className = "project-tags";
  p.tag.forEach(function (nome) {
    const li = document.createElement("li");
    li.textContent = nome;
    tag.append(li);
  });

  const link = document.createElement("a");
  link.href = p.link;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Vedi il codice →";

  scheda.append(titolo, testo, tag, link);
  return scheda;
}

// 3. IL COLLEGAMENTO: una scheda per ogni progetto, dentro la griglia.
document.getElementById("griglia").append(...progetti.map(creaScheda));
