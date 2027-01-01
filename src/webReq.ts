import axios from "axios";
import type {AxiosResponse} from "axios";

interface Todo{
    userID: number;
    id:number;
    title: string;
    completed: boolean

}

// JSON formatted sample web Request 

// {
//     "userID":1,
//     "id":1,
//     "title": "delectus aut autem",
//     "completed": false
// }

// Standard web request

// axios.get('https://example.com/data')
// .then(response=>{
//     console.log(response.data);
    
// })


const fetchData = async()=>{
    try{
        const response : AxiosResponse<Todo> =await axios.get(
            "https://jsonplaceholder.typeicode.com/todos/1"
        ); // The datatype of the response is this, it ia a generics 
        console.log("Todo", response.data);
        

    } catch(error:any){
        if(axios.isAxiosError(error)){
            console.log("Axios Error", error.message);
            if(error.response){
                console.log(error.response.status);
                
            }
        }
    }
}



