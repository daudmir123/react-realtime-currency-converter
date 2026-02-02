import { useState } from "react";
import { InputBox } from "./components"
import useCurrencyInfo from './hooks/useCurrencyInfo'

function App() {
  const [amount, onAmountChange] = useState(0)
  const [fromCurrency, setFromCurrency] = useState("usd")
  const [toCurrency, setToCurrency] = useState("pkr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyData = useCurrencyInfo(fromCurrency)

  const currencyOptions = Object.keys(currencyData)

  console.log(currencyOptions);

  const swap = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
    setConvertedAmount(amount)
    onAmountChange(convertedAmount)
  }
  const converted = () => {
    setConvertedAmount(amount * currencyData[toCurrency])
  }
  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundColor: 'beige',
      }}
    >
      <div className="w-full">
        <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              converted()
            }}
          >
            <div className="w-full mb-1">
              <InputBox
                label="From"
                amount={amount}
                onAmountChange={((amount) => onAmountChange(amount))}
                defaultCurrency={fromCurrency}
                currencyOption={currencyOptions}
                onCurrencyChange={(fromCurrency) => setFromCurrency(fromCurrency)}


              />
            </div>
            <div className="relative w-full h-0.5">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                onClick={swap}
              >
                swap
              </button>
            </div>
            <div className="w-full mt-1 mb-4">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={currencyOptions}
                onAmountChange={((amount) => onAmountChange(amount))}
                currencyOption={currencyOptions}
                defaultCurrency={toCurrency}
                onCurrencyChange={(toCurrency) => setToCurrency(toCurrency)}


              />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg"
              onClick={converted}
            >
              Convert
            </button>
          </form>
        </div>
      </div>
    </div>
  );


}

export default App
