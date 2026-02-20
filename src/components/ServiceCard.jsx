export default function ServiceCard({ type, title, description }) {
    return (
        <div className={`service-tile tile-${type}`}>
            <div className="service-description">
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </div>
    );
};