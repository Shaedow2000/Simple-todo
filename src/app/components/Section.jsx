import "./components.css";

function Section({ items }) {
  let list = items.map((item) => (
    <div className="section">
      <h3>{item.title}</h3>
      <button>{item.completed ? "Mark todo" : "Mark done"}</button>
    </div>
  ));

  return <div className="items-holder">{list}</div>;
}

export default Section;
