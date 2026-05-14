//Getter and Setter

// Getter
class BankAccount {
    readonly userId: number
    userName: string
    private userBalance: number

    constructor(userId: number, userName: string, userBalance: number) {
        this.userName = userName;
        this.userId = userId;
        this.userBalance = userBalance;
    }
    get getBalance() {
        return this.userBalance
    }

    set setBalance(amount: number) {
        this.userBalance = this.userBalance + amount
    }
}


const sayemAccount = new BankAccount(69696, "Sayem Billah", 100)

sayemAccount.setBalance = 200
console.log(sayemAccount.getBalance)
