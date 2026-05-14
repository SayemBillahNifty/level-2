// typeguard or type narrow
type Alphanumeric = number | string;

const add = (num1: Alphanumeric, num2: Alphanumeric) => {
    if (typeof num1 === 'number' && typeof num2 === 'number') {
        return num1 + num2
    } else {
        return num1.toString() + num2.toString()
    }
}


// Goal: Accept either a NormalUser or an AdminUser,
// then safely check (at runtime) if the user has an admin-only property.
// The `"role" in user` check is a *type guard* that narrows the union type.

type NormalUser = {
    name: string;
};

type AdminUser = {
    name: string;
    role: "Admin";
};

const getUserInfo = (user: NormalUser | AdminUser) => {
    // Type guard: if the "role" property exists, user must be AdminUser
    if ("role" in user) {
        // Inside this block, TypeScript treats `user` as AdminUser
        console.log(`Role: ${user.role}`);
    } else {
        // Inside this block, TypeScript treats `user` as NormalUser
        console.log("Sorry, no role (normal user).");
    }
};

// Example usages
getUserInfo({ name: "Sayem" });
getUserInfo({ name: "Sayem", role: "Admin" });