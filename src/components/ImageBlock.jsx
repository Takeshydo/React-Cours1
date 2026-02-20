export default function ImageBlock({ name, altText }) {
    return (
        <div className={`gallery-item img-${name}`}>
            <span className="sr-only">{altText}</span>
        </div>
    );
};