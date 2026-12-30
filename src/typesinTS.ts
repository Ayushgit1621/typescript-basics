/************ TYPE INFERENCING  **********/
// Here the tsc recognizes the types of the variables auto thur the values being used in the operations or assignment i.e. they infer the values

let drink ="Cold COffee" // drink will get a string type here 

let cups = Math.random()> 0.5 ? 10:'5' // it means the cups can get an o/p numbers or string 

/********* TWO TYPE OF ERRORS  **********/

// SYNTAX ERROR 


// TYPE ERROR 

let Name ="AyushDubey";
// Name = 24; The number is not assignable to Name since it is already recognized of string type 

/*********** TYPE ANNOTATION   ********/

let chaiFlavour: string = "Masala Chai"

chaiFlavour ="Ginger Tea"
// chaiFlavour =2 not valid



let chaiOrder: boolean // we annotated the type of the variable 