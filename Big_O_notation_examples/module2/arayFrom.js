const userRoles = ["user", "editor", "admin"];
const accessRoles = ["admin", "manager"];

const canAccess = userRoles.some((role) => accessRoles.includes(role));

console.log(canAccess);

const newArray = Array.from({ length: 10 }, (element, index) => index);

console.log(newArray);

const range = (start, stop, step) =>
  Array.from(
    { length: Math.ceil((stop - start) / step) },
    (_, i) => start + i * step,
  );

console.log(range(1, 10, 1));
