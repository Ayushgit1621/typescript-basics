function wrapinArr<T>(item:T):T[]{
    return [item]
}

// If this T type is passed in item, we get the array of T type only in the return 

wrapinArr ("masala")
wrapinArr (42)
wrapinArr ({flavour:"ginger"})
wrapinArr (
    [
        {flavour:"masala",price:42},{flavour:"Iced",price:50}
    ]
)

function pair <A,B> (a:A,b:B) : [A, B]{
    return [a,b]
}

pair("masala","test")
pair("adrak",20)
pair("Large",{flavour:"masala",price:42})
pair("masala",[])


/********* Generics Interfaces ***********/
interface Box <T>{
    content: T
}

const numbox:Box <number> ={
    content:10
}
const numbox1:Box <string> ={
    content:"Balls"
}

// Real world usecases for generics is from Api responses and Formstates in react

interface Apipromise <T> {
    status : number,
    data:T
}

const res: Apipromise <{flavour:string}> ={
    status:200,
    data: {flavour:"Masala"}
}



