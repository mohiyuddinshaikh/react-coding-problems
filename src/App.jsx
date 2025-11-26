import "./App.css";
import Folder from "./components/Folder";

const studyTree = {
  name: "Study Material",
  children: [
    {
      name: "Maths",
      children: [
        {
          name: "Algebra",
          children: [
            { name: "Linear Equations" },
            { name: "Quadratic Equations" },
          ],
        },
        {
          name: "Geometry",
          children: [{ name: "Triangles" }, { name: "Circles" }],
        },
      ],
    },
    {
      name: "Physics",
      children: [
        {
          name: "Mechanics",
          children: [{ name: "Newton's Laws" }, { name: "Work & Energy" }],
        },
        {
          name: "Optics",
          children: [{ name: "Reflection" }, { name: "Refraction" }],
        },
      ],
    },
    {
      name: "Chemistry",
      children: [
        {
          name: "Organic Chemistry",
          children: [{ name: "Hydrocarbons" }, { name: "Alcohols" }],
        },
      ],
    },
  ],
};

function App() {
  return (
    <div className="flex flex-col gap-2">
      <Folder studyTree={studyTree} />
    </div>
  );
}

export default App;
