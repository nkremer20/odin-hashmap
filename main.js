import { HashMap } from "./hashmap.js";

const test = new HashMap();

test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')
test.set('moon', 'green')
test.set('asdfas', 'yellow')
test.set('white', 'yellow')

// console.log(test.get('asdfas'));
// console.log(test.length())
// test.clear()
// test.remove('apple');
// console.log(test.values())
console.log(test.has('apple'))
// console.log(test.values());
// console.log(test.entries())

// console.log(test)