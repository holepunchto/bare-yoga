const { Node } = require('../..')

const root = new Node()
const leaf = new Node()

leaf.measure = () => ({ width: 30, height: 40 })

root.insertChild(leaf)
root.calculateLayout(100, 100)
