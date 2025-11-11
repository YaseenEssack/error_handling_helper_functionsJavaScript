function validateUserInput(input, type) {
  if (input === undefined || input === null) {
    throw new Error("Input cannot be null or undefined.");
  }

  switch (type) {
    case "string":
      if (typeof input !== "string" || input.trim() === "") {
        throw new TypeError("Expected a non-empty string.");
      }
      break;
    case "number":
      if (typeof input !== "number" || isNaN(input)) {
        throw new TypeError("Expected a valid number.");
      }
      break;
    case "array":
      if (!Array.isArray(input)) {
        throw new TypeError("Expected an array.");
      }
      break;
    default:
      throw new Error(`Unknown validation type: ${type}`);
  }

  return true;
}

function demonstrateErrors(value) {
  try {
    if (typeof value === "string" && value.includes("!")) {
      throw new SyntaxError("String contains invalid character '!'");
    }
    if (typeof value === "number" && value < 0) {
      throw new RangeError("Number cannot be negative.");
    }
    if (value === null) {
      throw new ReferenceError("Value cannot be null.");
    }

    console.log("Value is valid:", value);
  } catch (err) {
    if (err instanceof SyntaxError) {
      console.error("Syntax Error:", err.message);
    } else if (err instanceof RangeError) {
      console.error("Range Error:", err.message);
    } else if (err instanceof ReferenceError) {
      console.error("Reference Error:", err.message);
    } else {
      console.error("Unknown Error:", err.message);
    }
  }
}

const StringHelpers = {
  capitalize(str) {
    validateUserInput(str, "string");
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },

  reverse(str) {
    validateUserInput(str, "string");
    return str.split("").reverse().join("");
  },

  toCamelCase(str) {
    validateUserInput(str, "string");
    return str
      .toLowerCase()
      .split(/[\s-_]+/)
      .map((word, index) =>
        index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join("");
  },
};

const ArrayHelpers = {
  sum(arr) {
    validateUserInput(arr, "array");
    return arr.reduce((acc, val) => acc + val, 0);
  },

  average(arr) {
    validateUserInput(arr, "array");
    if (arr.length === 0) throw new Error("Cannot calculate average of empty array.");
    return this.sum(arr) / arr.length;
  },

  unique(arr) {
    validateUserInput(arr, "array");
    return [...new Set(arr)];
  },

  flatten(arr) {
    validateUserInput(arr, "array");
    return arr.flat(Infinity);
  },
};

try {
  console.log(StringHelpers.capitalize("hello"));
  console.log(StringHelpers.toCamelCase("hi"));
  console.log(ArrayHelpers.average([1, 2, 3, 4]));
  demonstrateErrors("Hi!");
  demonstrateErrors(-5);
  demonstrateErrors(null);
} catch (e) {
  console.error("Caught an error:", e.message);
}
