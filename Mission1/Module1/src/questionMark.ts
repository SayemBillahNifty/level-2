// ? : ternary operator
const score = 72
const grade = score >= 60 ? "pass" : "fail" // "pass"

// ?? : nullish coalescing operator
const nickname: string | null = null
const displayName = nickname ?? "Anonymous" // "Anonymous" (only null/undefined trigger the fallback)

// ?. optional chaining
const profile: { user?: { email?: string } } = { user: { email: "a@b.com" } }
const email = profile.user?.email // "a@b.com"; no error if user or email is missing

console.log({ grade, displayName, email })
