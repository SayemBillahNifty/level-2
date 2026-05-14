class Counter {
    static count: number = 0;

    increment() {
        return Counter.count = Counter.count + 1
    }
    decrement() {
        return Counter.count = Counter.count - 1
    }

    static globalIncrement() {
        return Counter.count = Counter.count - 1

    }
}

const instance1 = new Counter()
const instance2 = new Counter()

instance1.increment()
instance2.increment()
Counter.globalIncrement() // to globally increase the count of a class and for all instance

// because of the static property and Classname.property (instead of this.property), now no matter which instance we increment it one, it will increase for every instance
