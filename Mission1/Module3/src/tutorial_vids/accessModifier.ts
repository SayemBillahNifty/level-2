class BankAccount {
    readonly userId: number
    userName: string
    // private userBalance: number // Private property that will be only modifieable using a class Method only. like AddBalance. even children cant access it
    protected userBalance: number // Protected property that will be only modifieable using a class Method only. like AddBalance. also children can access it

    constructor(userId: number, userName: string, userBalance: number) {
        this.userName = userName;
        this.userId = userId;
        this.userBalance = userBalance;
    }
    addBalance(money: number) {
        this.userBalance += money
    }
}

class StudentBankAccount extends BankAccount {

}



const sayemAccount = new BankAccount(69696, "Sayem Billah", 10000)
sayemAccount.addBalance(100)

console.log(sayemAccount)