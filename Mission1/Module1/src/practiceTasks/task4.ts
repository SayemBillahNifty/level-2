// Instructions:
// Create a variable upperValue.
// Assign secretValue to it using Type Assertion.
// Call .toUpperCase() on the resulting value.

let secretValue: unknown = "typescript is awesome";

console.log((secretValue as string).toUpperCase())