// Scenario: You want a function that logs the length of various inputs (strings, arrays)
// but rejects types that don't have a .length.
// Instructions:
// Write a generic function logLength<T>(input: T).
// Constrain T to ensure it must


function logLength<T extends { length: number }>(input: T): number {
    return input.length;
}