import './EmployeeCard.css';

function EmployeeCard({ name, role, bio, photo }) {
  return (
    <article className="employee-card">
      <div className="employee-card__photo">
        {photo ? (
          <img src={photo} alt={name} />
        ) : (
          <span>Photo coming soon</span>
        )}
      </div>
      <div className="employee-card__details">
        <p className="employee-card__role">{role}</p>
        <h3 className="employee-card__name">{name}</h3>
        <p className="employee-card__bio">{bio}</p>
      </div>
    </article>
  );
}

export default EmployeeCard;
