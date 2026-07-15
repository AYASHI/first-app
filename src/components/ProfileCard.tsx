export const ProfileCard = ({name, work, age}) => {
  return (
    <div className="page">
      <h1>Meet the Team</h1>
      <div className="card">
        <div className="avatar">SA</div>
        <h2>{name}</h2>
        <p className="role">{work}</p>
        <p className="age">{age}</p>
        <div className="skills">
          <span className="badge">HTML</span>
          <span className="badge">{name}</span>
          <span className="badge">React</span>
        </div>
        <span className="available">✓ Available for hire</span>
      </div>
    </div>
  );
};
