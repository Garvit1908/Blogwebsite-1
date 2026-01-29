import React from "react";
import { createContext } from "react"
import { useState } from "react";

const baseUrl="https://codehelp-apis.vercel.app/api/get-blogs";
//create context
export const AppContext=createContext();

//provide context
export function AppContextProvider({children})
{
    const[loading,setloading]=useState();
    const[posts,setposts]=useState([])
    const[page,setpage]=useState(1);
    const[totalpages,setTotalpages]=useState(null);

    async function fetchblog(page=1)
    {
        setloading(true)
        let url=`${baseUrl}?page=${page}`

        try{
            const res=await fetch(url);
            const data=await res.json();
            console.log(data)
            setpage(data.page)
            setposts(data.posts)
            setTotalpages(data.totalPages)
        }
        catch(error)
        {
            console.log(error)
            setpage(1)
            setposts([]);
            setTotalpages(null);
        }
        setloading(false);
    }


    function pagechangehandler(page)
    {
        fetchblog(page)
    }



    const value={
        posts,
        setposts,
        loading,
        setloading,
        page,
        setpage,
        totalpages,
        setTotalpages,
        fetchblog,
        pagechangehandler
    }

    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
}