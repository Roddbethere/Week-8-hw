const DIGITS = "0123456789ABCDEF";
function baseConverter(decimal, base) {
  if (decimal === 0) return "0";
  const stack = new Stack();
  let number = decimal;
  let result = "";

  while (number > 0) {
    stack.push(Math.floor(number % base));
    number = Math.floor(number / base);
  }

  while (!stack.isEmpty()) {
    result += DIGITS[stack.pop()];
  }
  return result;
}

function isBalanced(str) {
  const stack = new Stack();
  const openers = "([{";
  const closers = ")]}";
  const matches = { ')': '(', ']': '[', '}': '{' };

  for (let char of str) {
    if (openers.includes(char)) {
      stack.push(char);
    } else if (closers.includes(char)) {
      if (stack.isEmpty() || stack.pop() !== matches[char]) {
        return false;
      }
    }
  }
  return stack.isEmpty();
}

class BrowserHistory {
  #back = new Stack();
  #forward = new Stack();
  #current = null;

  visit(url) {
    if (this.#current) {
      this.#back.push(this.#current);
    }
    this.#current = url;
    this.#forward.clear(); // Important: Forward history is wiped on new visit
  }

  back() {
    if (this.#back.isEmpty()) return "No history";
    this.#forward.push(this.#current);
    this.#current = this.#back.pop();
    return this.#current;
  }

  forward() {
    if (this.#forward.isEmpty()) return "No forward history";
    this.#back.push(this.#current);
    this.#current = this.#forward.pop();
    return this.#current;
  }

  current() { return this.#current; }
}