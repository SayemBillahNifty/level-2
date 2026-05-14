// onject destrcutring

const info = {
    name: "Sayem",
    age: 20,
    economics: {
        salary: 50000,
        expense: 30000
    }
}

const { name, economics: { salary } } = info;