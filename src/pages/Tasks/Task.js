import React from "react";

const Tasks = () => {
  return (
    <div className="flex gap-4">
      <div className="flex-1 bg-orange-500 text-white m-2 p-4 shadow-md shadow-orange-400 rounded">
        One
      </div>
      <div className="flex-1 bg-white text-black m-2 p-4 shadow-md shadow-gray-300 rounded">
        Two
      </div>
      <div className="flex-1 bg-green-700 text-white m-2 p-4 shadow-md shadow-green-400 rounded">
        Three
      </div>
    </div>
  );
};

export default Tasks;
