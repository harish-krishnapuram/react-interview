import { useEffect, useState } from "react";

function Demo() {

  const [count, setCount] = useState(0);

  console.log("Render");

  useEffect(() => {

    console.log("Mounted");

    return () => {
      console.log("Unmounted");
    };

  }, []);

  useEffect(() => {

    console.log("Count Updated");

  }, [count]);

  return (
    <div>

      <h2>{count}</h2>

      <button
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>

    </div>
  );
}

export default Demo;