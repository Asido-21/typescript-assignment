function formatValue(
  input: string | number | boolean
): string | number | boolean {
  if (typeof input === 'string') {
    return input.toUpperCase();
  } else if (typeof input === 'number') {
    return input * 10;
  } else if (typeof input === 'boolean') {
    return !input;
  }

  return input;
}

function getLength(input: string | any[]): number {
  if (typeof input === 'string') {
    return input.length;
  } else if (Array.isArray(input)) {
    let length = 0;
    for (let i = 0; i < input.length; i++) {
      length++;
    }
    return length;
  }
  return 0;
}

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails() {
    return 'Name: ' + this.name + ', Age: ' + this.age;
  }
}

function filterByRating(arr: { title: string; rating: number }[]) {
  const result: { title: string; rating: number }[] = [];

  for (let i = 0; i < arr.length; i++) {
    const item = arr[i];
    if (item && item.rating >= 4) {
      result.push(item);
    }
  }

  return result;
}

function filterActiveUsers(
  arr: { id: number; name: string; email: string; isActive: boolean }[]
) {
  const result: {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
  }[] = [];

  for (let i = 0; i < arr.length; i++) {
    const item = arr[i];
    if (item && item.isActive == true) {
      result.push(item);
    }
  }

  return result;
}

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails(obj: Book): string {
  let availability = obj.isAvailable ? 'Yes' : 'No';
  return (
    'Title: ' +
    obj.title +
    ', Author: ' +
    obj.author +
    ', Published: ' +
    obj.publishedYear +
    ', Available: ' +
    availability
  );
}

function getUniqueValues(
  arr1: (number | string)[],
  arr2: (number | string)[]
): (number | string)[] {
  const result: (number | string)[] = [];
  let resultIndex = 0;

  function addIfNotExists(value: number | string) {
    let exists = false;

    let k = 0;
    while (result[k] !== undefined) {
      if (result[k] === value) {
        exists = true;
        break;
      }
      k++;
    }

    if (!exists) {
      result[resultIndex] = value;
      resultIndex++;
    }
  }

  let i = 0;
  while (arr1[i] !== undefined) {
    addIfNotExists(arr1[i] as number | string);
    i++;
  }

  let j = 0;
  while (arr2[j] !== undefined) {
    addIfNotExists(arr2[j] as number | string);
    j++;
  }

  return result;
}

type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

function calculateTotalPrice(products: Product[]): number {
  let total = 0;

  for (let i = 0; i < products.length; i++) {
    const item = products[i];

    if (item) {
      let base = item.price * item.quantity;
      let finalPrice = base;

      if (item.discount !== undefined) {
        finalPrice = base * (1 - item.discount / 100);
      }

      total = total + finalPrice;
    }
  }

  return total;
}
