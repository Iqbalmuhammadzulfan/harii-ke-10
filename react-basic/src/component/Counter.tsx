import { useState } from "react";

type CounterProps = {
  className?: string;
};

const Counter = ({ className }: CounterProps) => {
  const [count, setCount] = useState(0);

  return (
    <div
      className={className}
      style={{ display: "flex", gap: "16px" }}
    >
      <button onClick={() => setCount(count - 1)}>Kurang</button>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>Tambah</button>
      <button onClick={() => setCount(0)}>RESET</button>
    </div>
  );
};

export default Counter;
