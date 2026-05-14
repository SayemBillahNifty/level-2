const UserRoles = {
    Admin: "Admin", //literal type
    Editor: "Editor",
    User: "User"
} as const

const canEdit = (role: keyof typeof UserRoles) => {
    if (role == "Admin") {
        console.log("You are an admin, you can edit")
    }
    else if (role == "Editor") {
        console.log("You are an Editor, you can edit")
    } else {
        console.log("You dont have permission")
    }
}

canEdit("Editor")


// Instead of using ENUMS, we can put as const, to strict the object mutation, and by using keyof and typeof, we can now use the same object as a type

// but what if in the object, key is not as same as the value. in such cases, we shall follow this method:

const UserRoles2 = {
    Admin: "ADMIN", //different as keys
    Editor: "EDITOR",
    User: "USER"
} as const

const canEdit2 = (role: (typeof UserRoles2)[keyof typeof UserRoles2]) => {
    if (role == "ADMIN") {
        console.log("You are an admin, you can edit")
    }
    else if (role == "EDITOR") {
        console.log("You are an Editor, you can edit")
    } else {
        console.log("You dont have permission")
    }
}

canEdit2("EDITOR")