class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  append(val) {
    let node = new Node(val);
    if (!this.head) {
      this.head = node;
    } else {
      this.tail.next = node;
    }
    this.tail = node;
    this.size++;
  }

  removeFirst() {
    if (!this.head) throw new Error("List is empty");

    let curFirst = this.head;
    this.head = curFirst.next;
    this.size--;

    if (this.size === 0) {
      this.tail = null;
    }

    return curFirst.val;
  }

  getFirst() {
    if (!this.head) throw new Error("List is empty");
    return this.head.val;
  }

  isEmpty() {
    return !this.head;
  }
}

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
    } else {
      this.tail.next = node;
      node.prev = this.tail;
    }
    this.tail = node;
    this.size++;

    return node;
  }

  removeFirst() {
    if (!this.head) throw new Error("List is empty");

    let curFirst = this.head;
    this.head = curFirst.next;
    this.size--;

    if (this.head) {
      this.head.prev = null;
    } else {
      this.tail = null;
    }

    curFirst.next = null;
    curFirst.prev = null;

    return curFirst.val;
  }

  getFirst() {
    if (!this.head) throw new Error("List is empty");
    return this.head.val;
  }

  isEmpty() {
    return !this.head;
  }
}

module.exports = { DoubleNode, DoubleLinkedList, LinkedList };
