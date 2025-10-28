const { DoubleNode, DoubleLinkedList, LinkedList } = require("./linkedList");
const Stack = require("./stack");

/**    REGULAR QUEUE CLASS      */
class Queue {
  constructor() {
    // with a single or double linked list
    this._list = new DoubleLinkedList();
    // this._list = new LinkedList();
  }

  enqueue(val) {
    this._list.append(val);
  }

  dequeue() {
    return this._list.removeFirst();
  }

  peek() {
    return this._list.getFirst();
  }

  isEmpty() {
    return this._list.isEmpty();
  }
}

/**    GOING BACK AND FOWARD BETWEEN SITES      */

class HistoryQueue {
  constructor() {
    this._list = new DoubleLinkedList();
    this.currentSite = null;
  }

  addSite(val) {
    if (!this.currentSite) {
      let node = this._list.append(val);
      this.currentSite = node;
    } else if (!this.currentSite.next) {
      let node = this._list.append(val);
      this.currentSite = node;
    } else {
      let node = new DoubleNode(val);

      this.currentSite.next = null;
      this._list.tail = this.currentSite;

      let count = 0;
      let current = this._list.head;
      while (current) {
        count++;
        current = current.next;
      }
      this._list.size = count;

      node.prev = this.currentSite;
      this.currentSite.next = node;
      this._list.tail = node;
      this._list.size++;
      this.currentSite = node;
    }
  }

  goForward() {
    if (!this.currentSite) throw new Error("No forward history");
    let curSite = this.currentSite;
    this.currentSite = curSite.next;
    return this.currentSite.val;
  }

  goBackward() {
    if (!this.currentSite) throw new Error("No backward history");
    let curSite = this.currentSite;
    this.currentSite = curSite.prev;
    return this.currentSite.val;
  }

  getCurrentSite() {
    if (!this.currentSite) throw new Error("No current site");
    return this.currentSite.val;
  }

  isEmpty() {
    return this._list.isEmpty();
  }
}

/**    REVERSE A STRING      */

class StringReverse {
  constructor(val) {
    this._stack = new Stack();
    this.word = val;
  }

  reverse() {
    for (const char of this.word) this._stack.push(char);

    const chars = [];
    while (!this._stack.isEmpty()) {
      chars.push(this._stack.pop());
    }
    return chars.join("");
  }
}

/**    BALANCED BRACKETS      */
class BalancedBrackets {
  constructor(val) {
    this._stack = new Stack();
    this.string = val;
    this.validPairs = {
      "(": ")",
      "{": "}",
      "[": "]",
    };
  }

  isBalanced() {
    for (const char of this.string) {
      if (this.validPairs[char]) {
        this._stack.push(char);
      } else if ([")", "}", "]"].includes(char)) {
        if (this._stack.isEmpty()) {
          return false;
        }
        const top = this._stack.pop();
        if (this.validPairs[top] != char) {
          return false;
        }
      }
    }
    return this._stack.isEmpty();
  }
}

/** ================= FOR NORMAL QUEUE ================= */
// let queue = new Queue();
// console.log("created queue");

// queue.enqueue(10);
// console.log("appended to queue");
// queue.enqueue(100);
// console.log("appended to queue");

// let removedNode = queue.dequeue();
// console.log(`removed ${removedNode} from queue`);

// let firstNode = queue.peek();
// console.log(`first node: ${firstNode}`);

// let empty = queue.isEmpty();
// console.log(`list empty before dequeue: ${empty}`);

// queue.dequeue();

// empty = queue.isEmpty();
// console.log(`list empty after dequeue: ${empty}`);

/** ================= FOR HISTORY QUEUE ================= */
// const history = new HistoryQueue();

// history.addSite("google.com");
// console.log(`added site: ${history.getCurrentSite()}`);

// history.addSite("petco.com");
// console.log(`added site: ${history.getCurrentSite()}`);

// history.addSite("youtube.com");
// console.log(`added site: ${history.getCurrentSite()}`);

// console.log(`goes backward to site 2: ${history.goBackward()}`);
// console.log(`goes backward to site 1: ${history.goBackward()}`);

// console.log(`goes back to site 2: ${history.goForward()}`);

// history.addSite("reddit.com");
// console.log(`added site: ${history.getCurrentSite()}`);

// console.log(`go to site 2: ${history.goBackward()}`);

/** ================= FOR HISTORY QUEUE ================= */
// const word = "hello";

// const reverse = new StringReverse(word);
// console.log(`Reversed '${word}' to '${reverse.reverse()}'`);

/** ================= FOR BALANCE BRACKET ================= */

let newBalance = new BalancedBrackets("{hello");
console.log(newBalance.isBalanced());

let newBalance2 = new BalancedBrackets("{hello}");
console.log(newBalance2.isBalanced());

let newBalance3 = new BalancedBrackets("{{{{hello");
console.log(newBalance3.isBalanced());

let newBalance4 = new BalancedBrackets("[{hello}}]");
console.log(newBalance4.isBalanced());

let newBalance5 = new BalancedBrackets("[{((hello))}]");
console.log(newBalance5.isBalanced());
