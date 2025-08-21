const shortestPath = (edges, nodeA, nodeB) => {
    const graph = buildGraph(edges)
    const queue = [[nodeA, 0]]
    const visited = { [nodeA]: true }
    if (!(nodeA in graph) || !(nodeB in graph)) {
        return -1
    }
    
    while (queue.length > 0) {
        const [currentNode, currentDistance] = queue.shift()

        if (currentNode === nodeB) {
            return currentDistance
        }

        for (let neighbor of graph[currentNode]) {
            if (!(neighbor in visited)) {
                visited[neighbor] = true
                queue.push([neighbor, currentDistance + 1])
            }
        }
    }

    return -1
}

const buildGraph = (edges) => {
    const graph = {}

    for (let edge of edges) {
        const [a, b] = edge

        if (!(a in graph)) {
            graph[a] = []
        }

        if (!(b in graph)) {
            graph[b] = []
        }

        graph[a].push(b)
        graph[b].push(a)
    }

    return graph
}

module.exports = {
    shortestPath
}
