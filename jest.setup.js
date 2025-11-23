import "@testing-library/jest-dom";

// Mock the process.env values
process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY = "test-api-key";
process.env.NEXT_PUBLIC_SUPABASE_URL ||= "http://localhost:54321";
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||= "test-anon-key";

// Mock console.error to keep the test output clean
const originalConsoleError = console.error;
console.error = (...args) => {
  // Suppress ReactDOM warnings
  if (
    typeof args[0] === "string" &&
    args[0].includes("Warning: ReactDOM.render is no longer supported")
  ) {
    return;
  }

  // Suppress CSS parsing errors from JSDOM (PrimeReact uses CSS @layer which JSDOM doesn't support)
  if (
    args[0] instanceof Error &&
    args[0].message &&
    args[0].message.includes("Could not parse CSS stylesheet")
  ) {
    return;
  }

  originalConsoleError.call(console, ...args);
};
