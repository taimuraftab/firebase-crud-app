import React from "react";

function NoContactFound() {
  return (
    <div className="flex justify-center">
      <div className="mt-50 flex h-18 w-70 items-center justify-center gap-4">
        <div>
          <img src="./images/Hands Contact.png" />
        </div>
        <div>
          <h1 className="font-semibold text-white">No Contact Found</h1>
        </div>
      </div>
    </div>
  );
}

export default NoContactFound;
