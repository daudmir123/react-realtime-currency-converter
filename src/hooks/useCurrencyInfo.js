import { useEffect, useState } from "react"

function useCurrencyInfo(currency) {
    const [data, setData] = useState({})
    useEffect(() => {

        async function getData() {
            const res = await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
            const resData = await res.json()
            setData(resData[currency])

        }
        getData()
    }, [currency])
    return data

}

export default useCurrencyInfo