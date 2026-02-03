{
  // Abstraction

  // 1. interface
  // 2. abstract

  interface Vehicle1 {
    startEngine(): void;
    stopEngine(): void;
    move(): void;
  }

  class Car1 implements Vehicle1 {
    startEngine(): void{
      console.log("I am starting the car engine");
    }
    stopEngine(): void {
      console.log("I am stopping the car");
    }
    move(): void {
      console.log("I am moving the car");
    }
    test(){
      console.log("I am just testing");
    }
  }

  const toyota = new Car1();
  toyota.startEngine();



  // abstract

  abstract class Car2 {
   abstract startEngine(): void
   abstract stopEngine(): void 
   abstract move(): void 
    test(){
      console.log("I am just Testing");
    }
  }
  class ToyotaCar extends Car2 {
    startEngine(): void {
      console.log("I am starting the car engine");
    }
    stopEngine(): void {
      console.log("I am stopping the car");
    }
    move(): void {
      console.log("I am moving the car");
    }

  }

  // const hondaCar = new Car2();
  // hondaCar.startEngine()
}