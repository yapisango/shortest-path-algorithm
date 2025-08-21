const { shortestPath } = require("./index");

describe("shortestPath", () => {
  test("finds shortest path in a connected graph", () => {
    const edges = [
      ["w", "x"],
      ["x", "y"],
      ["z", "y"],
      ["z", "v"],
      ["w", "v"],
    ];
    expect(shortestPath(edges, "w", "z")).toBe(2);
  });

  test("returns -1 if no path exists", () => {
    const edges = [
      ["a", "b"],
      ["c", "d"],
    ];
    expect(shortestPath(edges, "a", "d")).toBe(-1);
  });

  test("works with direct connection", () => {
    const edges = [
      ["a", "b"],
      ["b", "c"],
    ];
    expect(shortestPath(edges, "a", "b")).toBe(1);
  });

  test("handles longer paths correctly", () => {
    const edges = [
      ["a", "b"],
      ["b", "c"],
      ["c", "d"],
      ["d", "e"],
    ];
    expect(shortestPath(edges, "a", "e")).toBe(4);
  });

  test("returns 0 when start and end nodes are the same", () => {
    const edges = [
      ["a", "b"],
      ["b", "c"],
    ];
    expect(shortestPath(edges, "a", "a")).toBe(0);
  });
});
