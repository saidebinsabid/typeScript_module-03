{
  // Access Modifiers
  class BankAccount {
    readonly id: number;
    public name: string;
    protected _balance: number;

    constructor (id: number, name: string, balance: number){
      this.id = id;
      this.name = name;
      this._balance = balance;
    }
    public addDeposit(amount: number){
      this._balance = this._balance + amount;
    }
    public getBalance(){
      return this._balance
    }
  }
  // class StudentAccount extends BankAccount{
  //   test(){
  //     this.
  //   }
  // }

  const goribManusAccount = new BankAccount(111, "Mr, Gorib", 20);
  goribManusAccount.addDeposit(300);
  const myBalance = goribManusAccount.getBalance();
  console.log(myBalance);

}