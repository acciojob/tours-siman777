import { useEffect, useState } from "react";

const useFectch = (url) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    async function fetchData() {
        try {
            setLoading(true);
            setError(null);
            const res = await fetch(url);
            if (!res.ok) throw new Error("data not fetched sucessfully");
            const result = await res.json();
            console.log("API Data:", result);
            setData(result);
        } catch (err) {
            setError(err.message);
            console.log( err.message);
        } finally {
            setLoading(false);
        }
    }


    useEffect(() => {
        fetchData();
    }, [url])

    return { data, setData, loading, error, fetchData };

}

export default useFectch;
