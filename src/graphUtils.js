// Utilitários para criação de elementos do grafo

/**
 * Cria os nós do grafo baseado na matriz de adjacência
 * @param {Array} matrix - Matriz de adjacência
 * @returns {Array} Array de elementos de nós
 */
function createNodes(matrix) {
  const nodes = []
  for (let i = 0; i < matrix.length; i++) {
    nodes.push({
      data: {
        id: `n${i}`,
        label: `${Stations[i]}`,
      },
    })
  }
  return nodes
}

/**
 * Cria as arestas do grafo baseado na matriz de adjacência
 * @param {Array} matrix - Matriz de adjacência
 * @returns {Array} Array de elementos de arestas
 */
function createEdges(matrix) {
  const edges = []
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (matrix[i][j] === 1) {
        edges.push({
          data: {
            source: `n${i}`,
            target: `n${j}`,
          },
        })
      }
    }
  }
  return edges
}

function addEdges(oldMatrix, newMatrix) {
  const edges = []
  for (let i = 0; i < oldMatrix.length; i++) {
    for (let j = 0; j < oldMatrix[i].length; j++) {
      if (oldMatrix[i][j] !== newMatrix[i][j]) {
        edges.push({
          data: {
            source: `n${i}`,
            target: `n${j}`,
          },
        })
      }
    }
  }
  return edges
}

function addStyle(edges) {
  const styles = []
  for (let i = 0; i < edges.length; i++) {
    styles.push({
      selector: `edge[source = "${edges[i].data.source}"]edge[target = "${edges[i].data.target}"]`,
      style: {
        "line-color": "#3a86ff",
        "target-arrow-color": "#3a86ff",
        "loop-direction": "-45deg",
        "loop-sweep": "30deg",
        width: 3,
      },
    })

    styles.push({
      selector: `node[id="${edges[i].data.source}"], node[id="${edges[i].data.target}"]`,
      style: {
        "background-color": "#3a86ff",
        label: "data(label)",
        color: "#fff",
        "font-size": "12px",
        "text-valign": "center",
        "text-outline-width": 2,
        "text-outline-color": "#3a86ff",
      },
    })
  }

  return styles
}

/**
 * Cria todos os elementos (nós + arestas) do grafo
 * @param {Array} matrix - Matriz de adjacência
 * @returns {Array} Array completo de elementos do grafo
 */
function createGraphElements(matrix) {
  return [...createNodes(matrix), ...createEdges(matrix)]
}

function updateStyleNodeGraphElement(list) {
  const styles = []

  for (let i = 0; i < list.length; i++) {
    styles.push({
      selector: `node[label = "${list[i]}"]`,
      style: {
        "background-color": "#3a86ff",
        label: "data(label)",
        color: "#fff",
        "font-size": "12px",
        "text-valign": "center",
        "text-outline-width": 2,
        "text-outline-color": "#3a86ff",
      },
    })
  }
  
  return styles
}

function updateGraphElements(oldMatrix, newMatrix) {
  const edges = addEdges(oldMatrix, newMatrix)
  const style = addStyle(edges)
  return {
    elements: [...createNodes(oldMatrix), ...createEdges(oldMatrix), ...edges],
    style: style,
  }
}
