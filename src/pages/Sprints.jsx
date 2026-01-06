import { useEffect, useState } from "react";
import { getSprints, createSprint } from "../api/sprint.api";

const Sprints = () => {
  const [sprints, setSprints] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    getSprints().then(res => setSprints(res.data));
  }, []);

  const addSprint = async () => {
    await createSprint({ name });
    const res = await getSprints();
    setSprints(res.data);
  };

  return (
    <>
      <h2>Sprints</h2>
      <input onChange={e => setName(e.target.value)} />
      <button onClick={addSprint}>Add</button>
      <ul>
        {sprints.map(s => <li key={s._id}>{s.name}</li>)}
      </ul>
    </>
  );
};

export default Sprints;
