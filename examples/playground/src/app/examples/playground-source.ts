/** The playground's document. Its comments are the tour: the page itself has nothing but the editor. */
export const PLAYGROUND_SOURCE = `// This is a live ngx-codemirror editor. Try things out!

const orders = [
  { item: 'Keyboard', price: 80, paid: true },
  { item: 'Monitor', price: 240, paid: false },
  { item: 'Cable', price: 12, paid: true },
];

// 1. Rest the pointer on filter, map or reduce.
//    The tooltip is an Angular template.
const total = orders
  .filter((order) => order.paid)
  .map((order) => order.price)
  .reduce((sum, price) => sum + price, 0);

// 2. Rest the pointer on the underlined word, then press the fix.
//    The message is a template too.
var message = 'Total: ' + total;

// 3. Fold this function with the arrow next to its line number.
//    Click the placeholder to open it again.
function receipt(order) {
  const status = order.paid ? 'paid' : 'open';
  return order.item + ': ' + order.price + ' (' + status + ')';
}

// 4. Press Ctrl-F (Cmd-F on a Mac).
//    The search panel is made of plain inputs and buttons.

// 5. Type "f" after the dot to complete a method.
orders.
`;
