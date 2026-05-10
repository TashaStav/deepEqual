type Primitive = string | number | boolean | undefined | null;
type DeepEqualValue = Primitive | object | any[];

class Comparator {
  compare(a: DeepEqualValue, b:DeepEqualValue, context?: DeepEqualEngine): boolean {
    throw new Error("Метод compare должен быть переопределен");
  }

  canHandle(value: DeepEqualValue): boolean {
    throw new Error("Метод canHandle должен быть переопределен");
  }
}

class PrimitiveComparator extends Comparator {
  canHandle(value: DeepEqualValue): boolean {
    return value == null || typeof value !== "object";
  }

  compare(a: DeepEqualValue, b:DeepEqualValue): boolean {
    return a === b;
  }
}

class DateComparator extends Comparator {
  canHandle(value: DeepEqualValue): boolean {
    return value instanceof Date;
  }

  compare(a: DeepEqualValue, b:DeepEqualValue): boolean {
    return (
      a instanceof Date &&
      b instanceof Date && 
      a.getTime() === b.getTime());
  }
}


class RegExpComparator extends Comparator {
  canHandle(value: DeepEqualValue): boolean {
    return value instanceof RegExp;
  }

  compare(a: DeepEqualValue, b:DeepEqualValue): boolean {
    return (
      a instanceof RegExp &&
      b instanceof RegExp && 
      a.source === b.source && 
      a.flags === b.flags);
  }
}

class ArrayComparator extends Comparator {
  canHandle(value: DeepEqualValue): boolean {
    return Array.isArray(value);
  }

  compare(a: DeepEqualValue, b:DeepEqualValue, context: DeepEqualEngine): boolean {
    if (!Array.isArray(a) || !Array.isArray(b)) {
      return false;
    }

    if (a.length !== b.length){
      return false;
    }

    return a.every((item, index) => context.deepEqual(item, b[index]));
  }
}


class ObjectComparator extends Comparator {
  canHandle(value: DeepEqualValue): boolean {
    return value != null && typeof value === "object" && !Array.isArray(value);
  }

  compare(a: DeepEqualValue, b: DeepEqualValue, context : DeepEqualEngine): boolean {
    if (typeof b !== "object" || b == null || Array.isArray(b)) {
      return false;
    }

    const keysA = Object.keys(a as object);
    const keysB = Object.keys(b as object);

    if (keysA.length !== keysB.length) {
      return false;
    }

    return keysA.every(
      (key) => keysB.includes(key) && context.deepEqual((a as any)[key], (b as any)[key])
    );
  }
}

class DeepEqualEngine {
  private comparators: Comparator[];
  private visited: WeakMap<object, object>;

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

  deepEqual(a: DeepEqualValue, b:DeepEqualValue): boolean {
    if (a === b) return true;
    if (a == null || b == null) {
    return a === b;
  }
    if (typeof a !== typeof b) return false;
    if (typeof a === "object" && a !== null) {
      if (this.visited.has(a)) {
        return this.visited.get(a) === b;
    }
    this.visited.set(a, b as object);
  }

    const comparator = this.findComparator(a);
    if (!comparator) {
      throw new Error(`Не найден компаратор для типа: ${typeof a}`);
    }

    return comparator.compare(a, b, this);
  }

  findComparator(value: DeepEqualValue): Comparator | undefined {
    return this.comparators.find((comp) => comp.canHandle(value));
  }
}

export function deepEqual(a: DeepEqualValue, b:DeepEqualValue): boolean {
  const engine = new DeepEqualEngine();
  return engine.deepEqual(a, b);
}