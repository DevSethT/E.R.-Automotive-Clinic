import "./ServiceCard.css";

function ServiceCard({ name, description, img }) {
  return (
    <article className="service-card">
      <div className="service-card__icon-wrap">
        <img src={img} alt="" className="service-card__icon" />
      </div>
      <h3 className="service-card__title">{name}</h3>
      <p className="service-card__description">{description}</p>
    </article>
  );
}

export default ServiceCard;
