type A = null;
type B = string;

type C = A extends null ? true : B extends string ? true : false; // If A is null then C will be true, if not B is string then C will be true, otherwise false.

// Again

type Vehicle = {
    car: string,
    bike: string,
    boat: string
}

type CheckVehicle<T> = T extends keyof Vehicle ? true : false

type hasVehicle = CheckVehicle<"boat">

