type Product = {
    name: string,
    price: number,
    id: number,
    stock: number,
    color?: string
}

// Pick utility: that helps to manually pick types from a type

type ProductSummary = Pick<Product, "name" | "price" | "id">

// Omit Utitlity : removes a type and get others

type ProductWithoutStock = Omit<Product, "stock">

// Required: gets all types including optional and make them required

type RequiredProduct = Required<Product>

// Partial : gets everything and make them optional

type OptionalProduct = Partial<Product>

// Readonly<Product>

// Record