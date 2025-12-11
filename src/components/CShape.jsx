import { useEffect, useState } from "react";

const Row = ({ children }) => (
  <div style={{ display: "flex", gap: 50, marginBottom: 12 }}>{children}</div>
);

const Box = ({ item, updateValue }) => {
  const { index, value } = item;

  return (
    <div
      style={{
        width: 100,
        height: 100,
        border: "2px solid black",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 6,
        backgroundColor: value ? "lightgreen" : "yellow",
      }}
      onClick={() => updateValue(index)}
    >
      {index}
    </div>
  );
};

export default function CShape({ length = 7 }) {
  const [arr, setArr] = useState(
    Array.from({ length }, (_, i) => ({
      index: i + 1,
      value: false,
    }))
  );

  const allDone = arr.every((item) => item.value);

  console.log("arr", arr);
  console.log("allDone", allDone);

  const [isResetting, setIsResetting] = useState(false);
  useEffect(() => {
    if (allDone && !isResetting) {
      resetBlocks();
    }
  }, [allDone]);

  const resetBlocks = () => {
    setIsResetting(true);

    for (let i = 0; i < arr.length; i++) {
      setTimeout(() => {
        setArr((prev) => {
          return prev.map((item, idx) =>
            idx === i ? { ...item, value: false } : item
          );
        });

        if (i === arr.length - 1) {
          setIsResetting(false);
        }
      }, i * 1000);
    }
  };

  const updateValue = (index) => {
    setArr((prev) => {
      const temp = [...prev];
      const updateIndex = temp.findIndex((item) => item.index === index);
      if (updateIndex !== -1) {
        temp[updateIndex].value = true;
      }
      return temp;
    });
  };

  return (
    <div className="flex flex-col gap-10">
      <Row>
        {arr.slice(0, 3).map((n) => (
          <Box key={n} item={n} updateValue={updateValue} />
        ))}
      </Row>

      <Row>
        <Box item={arr[3]} updateValue={updateValue} />
      </Row>

      <Row>
        {arr.slice(4).map((n) => (
          <Box key={n} item={n} updateValue={updateValue} />
        ))}
      </Row>
    </div>
  );
}
