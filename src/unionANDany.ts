let subs: number | string =10 

let apiRequestStatus: 'pending' | 'success' | 'error'='pending'

// apiRequestStatus = "done" it is not possible bcz only three values are allowed 

let airlineSeat :'aisle' | 'window' | 'middle' = 'aisle'
airlineSeat = 'aisle'

const orders =['12', '20', '28','42']

/************ Type any ***********/
// This type tells that we dont need to know the variable-type for any kind of use it holds

let currorder; // type is any here and we can get anything allowed in the value getting from it 

let currentOrder: string | undefined;

for(let order of orders){
    if(order==='28'){
        currentOrder =order  
        break;  
    }
}

console.log(currentOrder); // here the types can be string or undefined as annotated in the currentOrder 

console.log(currorder);// here the type is (String, number)


/******** type unknown  ***********/

// This type tells that we dont know the variable-type right now, but we need to specify before using/updating/ the variable