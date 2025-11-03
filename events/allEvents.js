// const matrix = [
//   [1.0, 1.0, 0.0, 0.0, 0.0, 0.0],
//   [1.0, 1.0, 1.0, 0.0, 0.0, 1.0],
//   [0.0, 1.0, 1.0, 0.0, 0.0, 0.0],
//   [0.0, 0.0, 0.0, 1.0, 1.0, 1.0],
//   [0.0, 0.0, 0.0, 1.0, 1.0, 1.0],
//   [0.0, 1.0, 0.0, 1.0, 1.0, 1.0],
// ]

function updateGraphView(rows, columns, arr) {
  const graph = GraphViewGenerate("cy")
  const matrix = transformArrayInMatrix(rows, columns, arr)

  console.log(arr)
  graph.update(matrix)
}

const URL = "localhost"
const PORT = 8081

document.getElementById("reflective").addEventListener("click", async () => {
  const response = await fetch(`http://${URL}:${PORT}/closures/reflective`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      rows: 6,
      columns: 6,
      arr: graphData.matrix,
    }),
  })

  const responseJSON = await response.json()


  if(!responseJSON.data){
    console.log("é reflexivo")
  }
  
  console.log(responseJSON)

  updateGraphView(
    responseJSON.data.columns,
    responseJSON.data.columns,
    responseJSON.data.arr
  )
})

document.getElementById("symmitric").addEventListener("click", async () => {
  const response = await fetch(`http://${URL}:${PORT}/closures/symmitric`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      rows: 6,
      columns: 6,
      arr: graphData.matrix,
    }),
  })

  const responseJSON = await response.json()


  if(!responseJSON.data){
    console.log("é simetrico")
  }
  
  console.log(responseJSON)

  updateGraphView(
    responseJSON.data.columns,
    responseJSON.data.columns,
    responseJSON.data.arr
  )
})

document.getElementById("transitive").addEventListener("click", async () => {
  const response = await fetch(`http://${URL}:${PORT}/closures/transitive`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      rows: 6,
      columns: 6,
      arr: graphData.matrix,
    }),
  })

  const responseJSON = await response.json()


  if(!responseJSON.data){
    console.log("é transitivo")
  }
  
  console.log(responseJSON)

  updateGraphView(
    responseJSON.data.columns,
    responseJSON.data.columns,
    responseJSON.data.arr
  )
})


document.getElementById("maximal").addEventListener("click", async () => {
  const response = await fetch(`http://${URL}:${PORT}/extremes`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      rows: 6,
      columns: 6,
      arr: graphData.matrix,
    }),
  })

  const responseJSON = await response.json()
  
  console.log(responseJSON)

  const graph = GraphViewGenerate("cy")
  graph.updateStylesNode(responseJSON.data.maximals)
})

document.getElementById("minimal").addEventListener("click", async () => {
  const response = await fetch(`http://${URL}:${PORT}/extremes`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      rows: 6,
      columns: 6,
      arr: graphData.matrix,
    }),
  })

  const responseJSON = await response.json()
  
  console.log(responseJSON)

  const graph = GraphViewGenerate("cy")
  graph.updateStylesNode(responseJSON.data.minimal)
})


document.getElementById("max").addEventListener("click", async () => {
  const response = await fetch(`http://${URL}:${PORT}/extremes`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      rows: 6,
      columns: 6,
      arr: graphData.matrix,
    }),
  })

  const responseJSON = await response.json()
  
  console.log(responseJSON)

  const graph = GraphViewGenerate("cy")
  graph.updateStylesNode(responseJSON.data.maxs)
})


document.getElementById("min").addEventListener("click", async () => {
  const response = await fetch(`http://${URL}:${PORT}/extremes`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      rows: 6,
      columns: 6,
      arr: graphData.matrix,
    }),
  })

  const responseJSON = await response.json()
  
  console.log(responseJSON)

  const graph = GraphViewGenerate("cy")
  graph.updateStylesNode(responseJSON.data.mins)
})