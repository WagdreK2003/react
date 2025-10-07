// File: NameList.js
function NameList() {
  const names = ["Khushi", "Janavi", "Neha", "Riya"];

  return (
    <ul>
      {names.map((name, index) => (
        <li key={index}>{name}</li>
      ))}
    </ul>
  );
}

export default NameList;
