/** What the hover tooltip and the completion box show. Stand-in for your own docs service. */
const DOCS: Record<string, string> = {
  filter: 'Returns a new array with the elements that pass a test.',
  find: 'Returns the first element that passes a test.',
  flatMap: 'Maps every element, then flattens the result by one level.',
  forEach: 'Calls a function on every element.',
  map: 'Returns a new array with the result of calling a function on every element.',
  reduce: 'Combines all elements into a single value.',
  some: 'Tells whether at least one element passes a test.',
};

export const ARRAY_METHODS: readonly string[] = Object.keys(DOCS);

export function describeMethod(name: string): string | undefined {
  return Object.hasOwn(DOCS, name) ? DOCS[name] : undefined;
}
