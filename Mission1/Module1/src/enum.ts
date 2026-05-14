enum UserRoles {
    Admin = "Admin",
    Editor = "Editor",
    User = "User"
}

console.log(UserRoles.User)

// must run like: node --experimental-transform-types enum.ts