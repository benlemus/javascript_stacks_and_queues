const Stack = require("./stack");

class DoubleNode {
  constructor(val) {
    this.val = val;
    this.next = null;
    this.prev = null;
  }
}

class DoubleLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  append(val) {
    let node = new DoubleNode(val);
    if (!this.head) {
      this.head = node;
      this.tail = node;
      node.next = node;
      node.prev = node;
    } else {
      node.prev = this.tail;
      node.next = this.head;
      this.tail.next = node;
      this.head.prev = node;
      this.tail = node;
    }
    this.size++;
    return node;
  }

  removeNode(node) {
    if (!node || this.size === 0) throw new Error("Invalid node or empty list");

    let nextNode = node.next;
    node.prev.next = node.next;
    node.next.prev = node.prev;

    if (node === this.head) {
      this.head = nextNode;
    }
    if (node === this.tail) {
      this.tail = node.prev;
    }

    node.prev = null;
    node.next = null;
    this.size--;

    return nextNode;
  }

  getFirst() {
    if (!this.head) throw new Error("List is empty");
    return this.head.val;
  }

  isEmpty() {
    return !this.head;
  }
}

class Survivor {
  constructor(num, increm) {
    this._list = new DoubleLinkedList();
    this.num = num;
    this.increm = increm;
  }

  append() {
    for (let i = 1; i <= this.num; i++) {
      this._list.append(i);
    }
  }

  findSurvivor() {
    if (this._list.isEmpty()) return null;

    let curNode = this._list.head;
    let counter = 1;
    while (this._list.size > 1) {
      if (counter === this.increm) {
        curNode = this._list.removeNode(curNode);
        counter = 1;
      } else {
        curNode = curNode.next;
        counter++;
      }
    }

    console.log(this._list.head.val) ? this._list.head.val : null;
  }
}

class Calculator {
  constructor(expression) {
    this._stack = new Stack();
    this.expression = expression;
    this.operators = {
      "+": (a, b) => a + b,
      "-": (a, b) => a - b,
      "*": (a, b) => a * b,
      "/": (a, b) => a / b,
    };
  }

  evaluate() {
    const tokens = this.expression.trim().split(/\s+/);
    if (tokens.length === 0) throw new Error("No valid tokens in expression");

    for (const token of tokens) {
      if (this.operators[token]) {
        if (this._stack.size < 2) {
          throw new Error("Insufficient operands for operator: " + token);
        }
        const b = this._stack.pop();
        const a = this._stack.pop();
        if (isNaN(a) || isNaN(b)) {
          throw new Error("Invalid operands for operator: " + token);
        }
        const result = this.operators[token](a, b);
        this._stack.push(result);
      } else {
        const num = parseFloat(token);
        if (isNaN(num)) {
          throw new Error("Invalid token: " + token);
        }
        this._stack.push(num);
      }
    }

    if (this._stack.size !== 1) {
      throw new Error("Invalid expression: too many operands");
    }

    const result = this._stack.pop();
    if (isNaN(result)) {
      throw new Error("Invalid result");
    }
    console.log(result);
  }
}

/** ================= FOR FIND SURVIVOR ================= */
let newSurvivor = new Survivor(10, 3);
newSurvivor.append();
newSurvivor.findSurvivor();

let newSurvivor2 = new Survivor(15, 3);
newSurvivor2.append();
newSurvivor2.findSurvivor();

let newSurvivor3 = new Survivor(3, 3);
newSurvivor3.append();
newSurvivor3.findSurvivor();

/** ================= FOR POLISH CALCULATOR ================= */
// let calc1 = new Calculator("3 4 + 2 *");
// calc1.evaluate();

// let calc2 = new Calculator("10 2 /");
// calc2.evaluate();

// let calc3 = new Calculator("3 4 +");
// calc3.evaluate();

// let calc4 = new Calculator("5 1 2 + 4 * + 3 -");
// calc4.evaluate();
