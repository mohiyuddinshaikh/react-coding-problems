import React from "react";

export default function Folder({ studyTree, depth = 0 }) {
  console.log("studyTree, depth", studyTree, depth);

  const marginLeft = depth * 10;
  return (
    <details
      className="bg-gray-200 flex flex-col items-start"
      style={{
        marginLeft,
      }}
      open={depth < 1}
    >
      <summary>{studyTree?.name}</summary>
      {studyTree?.children?.map((item, index) => {
        console.log("item", item);
        if (item.children) {
          return <Folder studyTree={item} depth={depth + 1} />;
        }
        return (
          <div
            style={{
              marginLeft,
            }}
          >
            {item.name}
          </div>
        );
      })}
    </details>
  );
}
