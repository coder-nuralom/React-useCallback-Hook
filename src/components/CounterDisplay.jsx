import React from "react";

const CounterDisplay = React.memo(({ count }) => {
  console.log("counter display rendered");
  return (
    <div>
      <h2 className="text-center text-xl font-semibold">
        Count: <span className="text-green-400">{count}</span>
      </h2>
    </div>
  );
});

export default CounterDisplay;
