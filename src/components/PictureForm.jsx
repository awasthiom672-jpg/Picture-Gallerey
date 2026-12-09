import React, { useState } from 'react';

function PictureForm({ initialData, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initialData ? initialData.title : '');
  const [url, setUrl] = useState(
    initialData ? initialData.url || initialData.thumbnailUrl : ''
  );
  const [errors, setErrors] = useState({});

  const isValidUrl = (value) => {
    try {
      const parsed = new URL(value.trim());
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Picture title is required.';
    }

    if (!url.trim()) {
      newErrors.url = 'Picture URL is required.';
    } else if (!isValidUrl(url)) {
      newErrors.url = 'Please enter a valid http:// or https:// image URL.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      title: title.trim(),
      url: url.trim(),
    });
  };

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h2>{initialData ? 'Edit Picture' : 'Add Picture'}</h2>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="picture-title">Picture Title</label>
            <input
              id="picture-title"
              type="text"
              placeholder="e.g. Golden Gate Bridge"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors({ ...errors, title: '' });
              }}
            />
            {errors.title && <span className="error-text">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="picture-url">Picture URL</label>
            <input
              id="picture-url"
              type="url"
              placeholder="https://picsum.photos"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (errors.url) setErrors({ ...errors, url: '' });
              }}
            />
            {errors.url && <span className="error-text">{errors.url}</span>}
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {initialData ? 'Save Changes' : 'Add Picture'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PictureForm;