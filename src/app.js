// Aplicação principal para visualização de grafos

let graph = null
function GraphViewGenerate(containerId){
  if(graph) return graph

  graph = new GraphVisualization(containerId)
  return graph
}


class GraphVisualization {
  constructor(containerId) {
    this.containerId = containerId
    this.cy = null
  }

  /**
   * Inicializa a visualização do grafo
   */

  initialize() {
    const matrix = transformArrayInMatrix(6, 6, graphData.matrix)
    const elements = createGraphElements(matrix)
    this.cy = cytoscape({
      container: document.getElementById(this.containerId),
      elements: elements,
      style: graphStyles,
      layout: layoutOptions,
    })

    this.setupLayout()
    this.setupEvents()
  }

  update(newMatrix){
    const matrix = transformArrayInMatrix(6, 6, graphData.matrix)

    const data = updateGraphElements(matrix, newMatrix)
    this.cy = cytoscape({
      container: document.getElementById(this.containerId),
      elements: data.elements,
      style: [...graphStyles, ...data.style],
      layout: layoutOptions,
    })

    this.setupLayout()
    this.setupEvents()
  }

  updateStylesNode(list){
    const styles = updateStyleNodeGraphElement(list) 
  
    console.log(styles)

    this.cy.style().append(styles).update()
    
    this.setupLayout()
    this.setupEvents()
  }

  /**
   * Configura o layout do grafo
   */
  setupLayout() {
    this.cy.layout(layoutOptions)
    this.cy.fit()
  }

  /**
   * Configura eventos do grafo (pode ser expandido no futuro)
   */
  setupEvents() {
    // Eventos podem ser adicionados aqui conforme necessário
    this.cy.on("tap", "node", function (evt) {
      console.log("Nó clicado:", evt.target.data("label"))
    })
  }

  /**
   * Atualiza o layout do grafo
   */
  updateLayout() {
    this.cy.layout(layoutOptions).run()
  }

  /**
   * Redimensiona e centraliza o grafo
   */
  fitGraph() {
    this.cy.fit()
  }
}

// Inicializa a aplicação quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", function () {
  const graph = GraphViewGenerate("cy")
  graph.initialize()
})
