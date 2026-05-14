const postArray = [
    {id: "p-101", title: "intro to SQL", author: "Alex"},
    {id: "p-102", title: "Mastering CSS Grid", author: "Jordan"},
    {id: "p-103", title: "React State Management", author: "Taylor"},
    {id: "p-104", title: "Node.js Best Practices", author: "Sam"},
    {id: "p-105", title: "Understanding Closures", author: "Alex"},
    {id: "p-106", title: "Deploying with Docker", author: "Morgan"}
];

const lookupTable = postArray.reduce((table, post) =>{
    table[post.id] = post;
    return table
}, {})

console.log(lookupTable)