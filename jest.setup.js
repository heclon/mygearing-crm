import "@testing-library/jest-dom";
import "@testing-library/jest-dom/extend-expect";

// Mock the process.env values
process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY = "test-api-key";

// Mock console.error to keep the test output clean
const originalConsoleError = console.error;
console.error = (...args) => {
  if (
    typeof args[0] === "string" &&
    args[0].includes("Warning: ReactDOM.render is no longer supported")
  ) {
    return;
  }
  originalConsoleError.call(console, ...args);
};
