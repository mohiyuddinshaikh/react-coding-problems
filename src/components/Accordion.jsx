import { useState } from "react";
import "./Accordion.css";

const accordionContent = [
  {
    title: "HTML",
    content: `The HyperText Markup Language or HTML is the standard markup language
          for documents designed to be displayed in a web browser.`,
  },
  {
    title: "CSS",
    content: `Cascading Style Sheets is a style sheet language used for describing
          the presentation of a document written in a markup language such as
          HTML or XML.`,
  },
  {
    title: "JavaScript",
    content: `JavaScript, often abbreviated as JS, is a programming language that is
          one of the core technologies of the World Wide Web, alongside HTML and
          CSS.`,
  },
];

export default function Accordion() {
  const [accordion, setAccordion] = useState(() => initiateAccordion());
  console.log("accordion", accordion);

  function initiateAccordion() {
    return accordionContent.map((item, index) => {
      return {
        ...item,
        index,
        isOpen: false,
      };
    });
  }

  const toggleAccordion = (accordionIndex) => {
    setAccordion((old) => {
      console.log("old", old);
      return old.map((oldItem, oldIndex) => {
        if (oldIndex === accordionIndex) {
          return {
            ...oldItem,
            isOpen: !oldItem.isOpen,
          };
        }
        return { ...oldItem };
      });
    });
  };

  return (
    <div>
      {accordion.map((item, index) => {
        const { title, content, isOpen } = item;
        return (
          <div
            onClick={() => toggleAccordion(index)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && toggleAccordion(index)}
          >
            <div>
              {title}
              <span
                aria-hidden={true}
                className={
                  isOpen
                    ? "accordion-icon accordion-icon--rotated"
                    : "accordion-icon"
                }
              />
            </div>
            {isOpen ? <div>{content}</div> : null}
          </div>
        );
      })}
    </div>
  );
}
