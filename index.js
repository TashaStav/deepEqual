class Comparator {
  compare(a, b) {
    throw new Error("Метод compare должен быть переопределен");
  }

  canHandle(value) {
    throw new Error("Метод canHandle должен быть переопределен");
  }
}

class PrimitiveComparator extends Comparator {
  canHandle(value) {
    return value == null || typeof value !== "object";
  }

  compare(a, b) {
    return a === b;
  }
}

class DateComparator extends Comparator {
  canHandle(value) {
    return value instanceof Date;
  }

  compare(a, b) {
    return b instanceof Date && a.getTime() === b.getTime();
  }
}


class RegExpComparator extends Comparator {
  canHandle(value) {
    return value instanceof RegExp;
  }

  compare(a, b) {
    return b instanceof RegExp && a.source === b.source && a.flags === b.flags;
  }
}

class ArrayComparator extends Comparator {
  canHandle(value) {
    return Array.isArray(value);
  }

  compare(a, b, context) {
    if (!Array.isArray(b) || a.length !== b.length) {
      return false;
    }

    return a.every((item, index) => context.deepEqual(item, b[index]));
  }
}


class ObjectComparator extends Comparator {
  canHandle(value) {
    return value != null && typeof value === "object" && !Array.isArray(value);
  }

  compare(a, b, context) {
    if (typeof b !== "object" || b == null || Array.isArray(b)) {
      return false;
    }

    const keysA = Object.keys(a);
    const keysB = Object.keys(b);

    if (keysA.length !== keysB.length) {
      return false;
    }

    return keysA.every(
      (key) => keysB.includes(key) && context.deepEqual(a[key], b[key])
    );
  }
}

class DeepEqualEngine {
  constructor() {
    this.comparators = [
      new DateComparator(),
      new RegExpComparator(),
      new PrimitiveComparator(),
      new ArrayComparator(),
      new ObjectComparator(),
    ];
    this.visited = new WeakMap();
  }

  deepEqual(a, b) {
    if (a === b) return true;
    if (a == null || b == null) {
    return a === b;
  }
    if (typeof a !== typeof b) return false;
    if (typeof a === "object" && a !== null) {
      if (this.visited.has(a)) {
        return this.visited.get(a) === b;
    }
    this.visited.set(a, b);
  }

    const comparator = this.findComparator(a);
    if (!comparator) {
      throw new Error(`Не найден компаратор для типа: ${typeof a}`);
    }

    return comparator.compare(a, b, this);
  }

  findComparator(value) {
    return this.comparators.find((comp) => comp.canHandle(value));
  }
}

export function deepEqual(a, b) {
  const engine = new DeepEqualEngine();
  return engine.deepEqual(a, b);
}