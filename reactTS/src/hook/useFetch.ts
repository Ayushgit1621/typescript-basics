import { useState,useEffect } from "react";

interface FetchState <T>{
    data: T|null;
    loading: boolean;
    error: string| null;
}
// Fetch is either something comes or goes 

// hook is in some state either it loads something or not or it gets some error 

export function useFetch <T> (url:string):FetchState<T>{
    const [state, setState] = useState<FetchState<T>>({
        data:null,
    loading: true,
    error:null,
    });

    //useEffect to make Fetch Request 


    return state 
}

//useEffect to make Fetch Request 



