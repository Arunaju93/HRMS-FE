import { useEffect, useState } from "react";
import { getProjects, createProject } from "../api/project.api";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    getProjects().then(res => setProjects(res.data));
  }, []);

  const addProject = async () => {
    await createProject({ name });
    const res = await getProjects();
    setProjects(res.data);
  };

  return (
    <>
      <h2>Projects</h2>
      <input onChange={e => setName(e.target.value)} />
      <button onClick={addProject}>Add</button>
      <ul>
        {projects.map(p => <li key={p._id}>{p.name}</li>)}
      </ul>
    </>
  );
};

export default Projects;
