
class Node {
    constructor (coord, path = []) {
        this.coord = coord;
        this.path = path;
    }
}

class Tree {
    constructor (origin, target) {
        this.target = target;
        this.found = false;
        this.origin = this.#buildPath(origin);
    }

    #buildPath(origin) {
        let q = [];
        q.push(new Node(origin));
        let iterations = 0;

        while (q.length !== 0) {
            let curr = q.shift();

            let x = curr.coord[0];
            let y = curr.coord[1];
            if (x < 0 || x > 7 || y < 0 || y > 7) continue;

            if (curr.path.includes(curr.coord.toString())) continue;
            curr.path.push(curr.coord.toString());

            console.log(curr.path);
            iterations++;
            console.log(iterations);

            if (x === this.target[0] && y === this.target[1]) {
                this.found = true;
                return new Node (this.target, curr.path);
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

export {Tree}