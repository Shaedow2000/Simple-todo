function Section({ items }) {
  let list = items.map((item) => (
    <div>
      <h3>{item.title}</h3>
      <button>{item.completed ? "Mark todo" : "Mark done"}</button>
    </div>
  ));

  return <div>{list}</div>;
}

export default Section;
