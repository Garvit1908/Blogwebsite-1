import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";


const Pagination=()=>{
    const{page,totalpages,pagechangehandler,loading}=useContext(AppContext)
    
    if(!totalpages) return null;
    
    return(
        <div className="flex justify-center items-center gap-4 p-4">
            {loading ? (
                <div />
            ) : (
                <>
                    {page > 1 && (
                        <button
                            className="text-black font-bold text-xl bg-red-200 px-4 py-2 rounded hover:bg-red-300"
                            onClick={() => pagechangehandler(page - 1)}
                        >
                            Previous
                        </button>
                    )}

                    {page < totalpages && (
                        <button
                            className="text-black font-bold text-xl bg-red-200 px-4 py-2 rounded hover:bg-red-300"
                            onClick={() => pagechangehandler(page + 1)}
                        >
                            Next
                        </button>
                    )}

                    <p className="text-lg font-semibold">
                        Page {page} of {totalpages}
                    </p>
                </>
            )}
        </div>
    )
}

export default Pagination;
