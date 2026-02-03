{
  // Getter and Setter
   class BankAccount {
    readonly id: number;
    public name: string;
    protected _balance: number;

    constructor (id: number, name: string, balance: number){
      this.id = id;
      this.name = name;
      this._balance = balance;
    }
    set deposit(amount: number){
      this._balance = this.balance + amount
    }

    // public addDeposit(amount: number){
    //   this._balance = this._balance + amount;
    // }

      // Getter
      get balance (){
        return this._balance;
      }





    // public getBalance(){
    //   return this._balance
    // }
  }

  const goribManusAccount = new BankAccount(111, "Mr, Gorib", 20);
  // goribManusAccount.addDeposit(300);
  // const myBalance = goribManusAccount.getBalance();
  // console.log(myBalance);

  const myBalance = goribManusAccount.balance //property er moto kore
  goribManusAccount.deposit = 50;
  console.log(myBalance);
}