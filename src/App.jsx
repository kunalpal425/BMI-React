import React, { useState } from "react";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [message, setMessage] = useState("");

  const calBMI = (e) => {
    e.preventDefault();

    if (weight==0 || height==0) {
      alert("Please enter valid weight and height");
      return;
    }

    const bmiValue = (weight / ((height * height) / 10000)).toFixed(2);
    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setMessage("You are underweight");
    } else if (bmiValue < 24.9) {
      setMessage("You have a normal weight");
    } else if (bmiValue < 29.9) {
      setMessage("You are overweight");
    } else {
      setMessage("You are obese");
    }
  };

  const handleClear = () => {
    setWeight("");
    setHeight("");
    setBmi("");
    setMessage("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-[26rem] bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-6">
          BMI Calculator
        </h1>

        <form onSubmit={calBMI} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">
              Weight (kg)
            </label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Height (cm)
            </label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white rounded-md py-2 font-semibold"
            >
              Calculate
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="flex-1 bg-gray-400 hover:bg-gray-500 text-white rounded-md py-2 font-semibold"
            >
              Clear
            </button>
          </div>

          {bmi && (
            <div className="text-center mt-4">
              <h2 className="text-xl font-semibold">
                Your BMI: <span className="text-blue-600">{bmi}</span>
              </h2>
              <p className="mt-2 text-gray-700">{message}</p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default App;
