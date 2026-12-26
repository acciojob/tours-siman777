import React from "react";
import useFectch from "../hooks/useFetch";

const App = () => {
    const API="https://www.course-api.com/react-tours-project";
    const {data,setData,loading,error,fetchData}=useFectch(API);

    if(loading) return <h2>Loading...</h2>
    if(error) return <h2>{error}</h2>
    console.log({data})
    return(
      <main id="main">

      </main>
    )
}
export default App;
