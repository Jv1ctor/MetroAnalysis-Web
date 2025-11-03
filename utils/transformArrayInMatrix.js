function transformArrayInMatrix(rows, columns, array) {
  const newArr = []
  for (let i = 0; i < rows; i++) {
    const row = []
    for (let j = 0; j < columns; j++) {
      const index = i * columns + j
      row.push(array[index])

    }
    newArr.push(row)
  }

  return newArr
}
