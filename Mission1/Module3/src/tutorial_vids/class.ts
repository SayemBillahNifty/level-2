// Class

class Animal {
    name: string;
    species: string;
    sound: string;
    constructor(name: string, species: string, sound: string) {
        this.name = name,
            this.species = species,
            this.sound = sound
    }
    makeSOund() {
        console.log(this.sound)
    }
}

//Object

const dog = new Animal('dogesh', 'local', 'woof')

//operation

console.log(dog.name)
console.log(dog.species)
console.log(dog.sound)
dog.makeSOund()


// Another way acheive this same thing is. 
class Animal2 {
    constructor(public name: string, public species: string, public sound: string) { }
    makeSound() {
        console.log(this.sound)
    }
}

const tiger = new Animal2('tiger', 'royal bengal', 'haloom')
console.log(tiger.name)
console.log(tiger.species)
console.log(tiger.sound)
tiger.makeSound()

