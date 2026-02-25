export default {
  testEnvironment: "node",
  collectCoverage: true,
  coverageDirectory: "coverage",
  testMatch: ["**/*.test.js"],
  verbose: true,
  transform: {} // Tells Jest to let Node handle ES modules natively
};