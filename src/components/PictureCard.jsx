function PictureCard({ picture, onEdit, onDelete }) {
  const imageSrc = picture.url || picture.thumbnailUrl;

  return (
    <div className="picture-card">
      <div className="image-wrapper">
        <img
          src={imageSrc}
          alt={picture.title}
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co';
          }}
        />
      </div>
      <div className="card-body">
        <h3 className="card-title">{picture.title}</h3>
        <div className="card-actions">
          <button
            type="button"
            className="btn btn-edit"
            onClick={() => onEdit(picture)}
          >
            Edit
          </button>
          <button
            type="button"
            className="btn btn-delete"
            onClick={() => onDelete(picture)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default PictureCard;