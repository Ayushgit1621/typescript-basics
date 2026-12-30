class Chai{
    flavour: string;
    // price:number

    // constructor (flavour:string,price:number){
    //     this.flavour = flavour
    //     this.price =price
    // }


    constructor (flavour:string){
        this.flavour = flavour
        console.log(this); // this carries the reference of the one which created the object (here it is masalaChai)
        
    }
}

const masalaChai =new Chai("Ginger")
masalaChai.flavour="Masala"

/********** Access Modifiers  **********/

class Chai1{
    public flavour1: string ="Masala"

    private secretStuff: string ="Cardamom" // The private items can't be accessed directly, hence the reveal method is needed

    reveal(){
        return this.secretStuff //
    }
}

const c =new Chai1()
console.log(c.flavour1);   // Output: "Masala"
console.log(c.reveal());   // Output: "Cardamom"

// now on c.gives public items (& protected only visible inside the class itself and its child classes ) not the private one until the reveal is accessed 

class Shop{
      protected shopName: string ="Chai Corner"
}
class Branch extends Shop{
    getName(){
        return this.shopName // this one runs
    }
}

const b = new Branch();
console.log(b.getName());  // Output: "Chai Corner"


class Wallet{
    #balance =100

    getBalance(){
        return this.#balance
    }
}

const w = new Wallet();
console.log(w.getBalance()); // Output: 100

/********** readonly properties  *******/

class Cup{
    readonly capacity:number =250 // cant be changed can only be read

    constructor (capacity:number){
        this.capacity =capacity
    }
}

/************ Controlled gets (getter setter)  ***********/

class ModernChai{
    private _sugar = 2

    get sugar(){
        return this._sugar
    }

    set sugar(value:number){
        if(value>3) throw new Error("Too sweet")
            this._sugar =value
    }
}

const c1 =new ModernChai()
console.log(c1.sugar=3)

/*********** Static members ************/

class EkChai{
    static shopName ="Chai Cafe"

    constructor (public flavour:string){}
}

console.log(EkChai.shopName);
// Here we do not need the objects 

/******** Abstract classes *********/

abstract class Drink{
    abstract make (): void
}


class MyChai extends Drink{
    make(): void {
        console.log("Brewing Chai");
        
    }
}

/****** Composition  *********/

class Heater{
    heat(){}
}

class ChaiMaker {
    constructor (private heater : Heater){}

    make(){
        this.heater.heat // this is composition instead of inheritance to access the methods of other class 
    }
}

