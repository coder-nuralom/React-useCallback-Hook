import React from "react";

const ActionsButtons = React.memo(({ Increase, Decrease }) => {
  console.log("Actions rendered");
  return (
    <div className="flex items-center gap-4">
      <button
        onClick={Increase}
        className="flex-1 py-2 bg-green-600 rounded-lg hover:bg-green-700"
      >
        Increase
      </button>
      <button
        onClick={Decrease}
        className="flex-1 py-2 bg-red-600 rounded-lg hover:bg-red-700"
      >
        Decrease
      </button>
    </div>
  );
});

export default ActionsButtons;
