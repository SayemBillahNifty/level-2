// Instructions:
// Write a function getZipCode that reaches deep into the object.
// If any part of the path is missing, or if the zipCode is null/undefined, return
// "00000".


type UserResponse = {
    info?: {
        address?: {
            zipCode?: string;
        }
    }
};

function getZipCode(response: UserResponse) {
    const zc = response.info?.address?.zipCode ?? "00000"
    return zc
}

console.log(getZipCode({
    info: {
        address: {
            zipCode: "hello"
        }
    }
}))