function categorizeElements(arr) {
    const categories = {}

    if (!Array.isArray(arr) || arr.length === 0) {
        return 'Input must be an array';
    }

    for (let element of arr) {
        let type = typeof element;

        if (element === null) {
          return 'Error: null value is not allowed';
        }

        if (Array.isArray(element)) {
          type = 'array';
        }

        if (element instanceof Object && !Array.isArray(element)) {
          type = 'object';
        }

        categories[type] = categories[type] || [];
        categories[type].push(element);
    }

    return categories;
}

const data = [
  1,
  2,
  'hello',
  'world',
  true,
  false,
  [2,3,4],
  3.14,
  [1, 2, 3],
  { key: 'value' },
  { name: 'Angga Vb' }
]

const result = categorizeElements(data)
// console.log(result)

for (let key in result) {
    console.log(`Category ${key} have ${result[key].length} data`);
}
