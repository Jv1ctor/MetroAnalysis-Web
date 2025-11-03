// Configurações de estilo para o Cytoscape
const graphStyles = [
  {
    selector: "node",
    style: {
      "background-color": "#e5e5e5",
      label: "data(label)",
      color: "#274c77",
      "font-size": "12px",
      "text-valign": "center",
      "text-outline-width": 2,
      "text-outline-color": "#e5e5e5",
    },
  },
  {
    selector: "edge",
    style: {
      width: 2,
      "line-color": "#8ea8c3",
      "target-arrow-shape": "triangle",
      "target-arrow-color": "#8ea8c3",
      "curve-style": "bezier",
      "arrow-scale": 1.2,
    },
  },
  {
    // Destaque para laços (i → i)
    selector: "edge[source = target]",
    style: {
      "line-color": "#da2c38",
      "target-arrow-color": "#da2c38",
      "loop-direction": "-45deg",
      "loop-sweep": "30deg",
      width: 3,
    },
  },
]
