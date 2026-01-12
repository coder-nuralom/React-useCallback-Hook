import React, { useCallback, useState } from "react";
import CounterDisplay from "./CounterDisplay";
import ActionsButtons from "./ActionsButtons";

const ParentComponent = () => {
  const [themeCount, setThemeCount] = useState(0);
  const [count, setCount] = useState(0);

  const handleIncrease = useCallback(() => {
    setCount(count + 1);
  }, [count]);

  const handleDecrease = useCallback(() => {
    setCount(count - 1);
  }, [count]);

  console.log("parent rendered");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="max-w-3xl bg-gray-800 rounded-xl text-white p-6 shadow-lg space-y-4">
        <h1 className="text-2xl text-center font-bold capitalize">
          Optimized Counter Dashboard
        </h1>
        <CounterDisplay count={count} />
        <ActionsButtons Increase={handleIncrease} Decrease={handleDecrease} />
        <button
          onClick={() => setThemeCount(themeCount + 1)}
          className="w-full mt-2 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-700 cursor-pointer"
        >
          Change theme count ({themeCount})
        </button>
      </div>
    </div>
  );
};

export default ParentComponent;
