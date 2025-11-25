class Node {
    constructor (coord, parent = null) {
        this.coord = coord;
        this.parent = parent;
    }
}

class Tree {
    constructor (origin, target) {
        this.origin = origin;
        this.target = target;
        this.path = this.#buildPath();
    }

    #buildPath() {
        const q = [new Node(this.origin)];
        const visited = new Set([this.origin.toString()]);

        while (q.length > 0) {
            const curr = q.shift();
            const [x, y] = curr.coord;

            if (x < 0 || x > 7 || y < 0 || y > 7) continue;

            if (x === this.target[0] && y === this.target[1]) {
                return this.#reconstructPath(curr);
            }

            const moves = [
                [x - 1, y + 2], [x + 1, y + 2],
                [x - 1, y - 2], [x + 1, y - 2],
                [x - 2, y + 1], [x - 2, y - 1],
                [x + 2, y + 1], [x + 2, y - 1]
            ];

            for (const move of moves) {
                const key = move.toString();

                if (move[0] < 0 || move[0] > 7 || move[1] < 0 || move[1] > 7) continue;
                if (visited.has(key)) continue;

                visited.add(key);
                q.push(new Node(move, curr));
            }
        }
    }

    #reconstructPath(node) {
        const path = [];
        while (node) {
            path.unshift(node.coord);
            node = node.parent;
        }
        return path;
    }
}

function knightMoves (origin, target) {
    if (!Array.isArray(origin) || !Array.isArray(target)) {
        throw new Error("Parameters need to be arrays.");
    }
    if (origin.length !== 2 || target.length !== 2) {
        throw new Error("Parameters need to be two coordinates each.");
    }
    if ([origin[0], origin[1], target[0], target[1]].every(n => typeof n !== "number")) {
        throw new Error("Coordinates need to be numbers.");
    }
    if ([origin[0], target[0]].every(x => x < 0 && x > 7) ||
        [origin[1], target[1]].every(y => y < 0 && y > 7)) {
        throw new Error("Coordinates need to be between 0 and 7.");
    }

    const result = new Tree(origin, target);
    const moves = result.path.length - 1;

    console.log(`You made it in ${moves} moves! Here's your path:`);
    result.path.forEach(coord => console.log(coord));

    return result.path;
}

export {knightMoves};