class Node {
    constructor (coord, path = []) {
        this.coord = coord;
        this.path = path;
    }
}

class Tree {
    constructor (origin, target) {
        this.target = target;
        this.path = this.#buildPath(origin);
    }

    #buildPath(origin) {
        let q = [];
        q.push(new Node(origin));

        while (q.length !== 0) {
            let curr = q.shift();

            let x = curr.coord[0];
            let y = curr.coord[1];
            if (x < 0 || x > 7 || y < 0 || y > 7) continue;

            let stringify = [];
            curr.path.forEach(coord => stringify.push(coord.toString()));
            if (stringify.includes(curr.coord.toString())) continue;
            curr.path.push(curr.coord);

            if (x === this.target[0] && y === this.target[1]) {
                return curr.path;
            }

            q.push(new Node([x - 1, y + 2], [...curr.path]));
            q.push(new Node([x + 1, y + 2], [...curr.path]));
            q.push(new Node([x - 1, y - 2], [...curr.path]));
            q.push(new Node([x + 1, y - 2], [...curr.path]));
            q.push(new Node([x - 2, y + 1], [...curr.path]));
            q.push(new Node([x - 2, y - 1], [...curr.path]));
            q.push(new Node([x + 2, y + 1], [...curr.path]));
            q.push(new Node([x + 2, y - 1], [...curr.path]));
        }
    }
}

function knightMoves (origin, target) {
    if (Array.isArray(origin) === false || Array.isArray(target) === false) {
        throw new Error("Parameters need to be arrays.");
    }
    if (origin.length !== 2 || target.length !== 2) {
        throw new Error("Parameters need to be two coordinates each.");
    }
    if (typeof origin[0] !== "number" || typeof origin[1] !== "number"
        || typeof target[0] !== "number" || typeof target[1] !== "number") {
        throw new Error("Parameter coordinates need to be numbers.");
    }
    if (origin[0] < 0 || origin[0] > 7 || origin[1] < 0 || origin[1] > 7
        || target[0] < 0 || target[0] > 7 || target[1] < 0 || target[1] > 7) {
        throw new Error("Parameter coordinates need to be between 0 and 7.");
    }

    const knight = new Tree(origin, target);
    const moves = knight.path.length - 1;

    console.log(`You made it in ${moves} moves! Here's your path:`);
    knight.path.forEach(coord => console.log(coord));
}

export {knightMoves}