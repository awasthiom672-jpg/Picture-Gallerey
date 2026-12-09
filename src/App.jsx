import React, { useState, useEffect } from 'react';
import PictureCard from './components/PictureCard';
import PictureForm from './components/PictureForm';
import './App.css';

const API_URL = 'https://typicode.com';
const STORAGE_KEY = 'picture_gallery_v2';

const SAMPLE_PICTURES = [
  {
    albumId: 1,
    id: 1,
    title: 'accusamus beatae ad facilis cum similique qui sunt',
    url: ['https://picsum.photos', 'seed', '1', '600'].join('/'),
    thumbnailUrl: ['https://picsum.photos', 'seed', '1', '150'].join('/'),
  },
  {
    albumId: 1,
    id: 2,
    title: 'reprehenderit est deserunt velit ipsam',
    url: ['https://picsum.photos', 'seed', '2', '600'].join('/'),
    thumbnailUrl: ['https://picsum.photos', 'seed', '2', '150'].join('/'),
  },
  {
    albumId: 1,
    id: 3,
    title: 'officia porro iure quia iusto qui ipsa ut modi',
    url: ['https://picsum.photos', 'seed', '3', '600'].join('/'),
    thumbnailUrl: ['https://picsum.photos', 'seed', '3', '150'].join('/'),
  },
  {
    albumId: 1,
    id: 4,
    title: 'culpa odio esse rerum omnis laboriosam voluptate repudiandae',
    url: ['https://picsum.photos', 'seed', '4', '600'].join('/'),
    thumbnailUrl: ['https://picsum.photos', 'seed', '4', '150'].join('/'),
  },
  {
    albumId: 1,
    id: 5,
    title: 'natus nisi omnis corporis facere molestiae rerum in',
    url: ['https://picsum.photos', 'seed', '5', '600'].join('/'),
    thumbnailUrl: ['https://picsum.photos', 'seed', '5', '150'].join('/'),
  },
  {
    albumId: 1,
    id: 6,
    title: 'accusamus ea aliquid et amet sequi nemo',
    url: ['https://picsum.photos', 'seed', '6', '600'].join('/'),
    thumbnailUrl: ['https://picsum.photos', 'seed', '6', '150'].join('/'),
  },
];

function App() {
  const [pictures, setPictures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPicture, setEditingPicture] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  const showSuccess = (msg) => {
    setStatusMessage(msg);
    setTimeout(() => {
      setStatusMessage('');
    }, 3500);
  };

  const saveGallery = (updatedPictures) => {
    setPictures(updatedPictures);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPictures));
  };

  useEffect(() => {
    const savedGallery = localStorage.getItem(STORAGE_KEY);

    if (savedGallery !== null) {
      setPictures(JSON.parse(savedGallery));
      setLoading(false);
      return;
    }

    const fetchInitialPictures = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        const initialList = Array.isArray(data) ? data.slice(0, 6) : SAMPLE_PICTURES;
        saveGallery(initialList);
      } catch (err) {
        console.warn('API fetch failed, loading preloaded sample images:', err);
        saveGallery(SAMPLE_PICTURES);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialPictures();
  }, []);

  const handleOpenAdd = () => {
    setEditingPicture(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (picture) => {
    setEditingPicture(picture);
    setIsFormOpen(true);
  };

  const handleFormSubmit = ({ title, url }) => {
    if (editingPicture) {
      const updated = pictures.map((pic) =>
        pic.id === editingPicture.id
          ? { ...pic, title, url, thumbnailUrl: url }
          : pic
      );
      saveGallery(updated);
      showSuccess('Picture updated successfully!');
    } else {
      const newPicture = {
        albumId: 1,
        id: Date.now(),
        title,
        url,
        thumbnailUrl: url,
      };
      saveGallery([newPicture, ...pictures]);
      showSuccess('Picture added successfully!');
    }

    setIsFormOpen(false);
    setEditingPicture(null);
  };

  const handleDelete = (picture) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${picture.title}"?`
    );
    if (!confirmed) return;

    const remaining = pictures.filter((pic) => pic.id !== picture.id);
    saveGallery(remaining);
    showSuccess('Picture deleted successfully!');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h1>Picture Gallery</h1>
          <p className="subtitle">View, add, edit, and manage your collection</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={handleOpenAdd}>
          + Add Picture
        </button>
      </header>

      {statusMessage && (
        <div className="alert alert-success" role="status">
          {statusMessage}
        </div>
      )}

      {loading ? (
        <p className="empty-state">Loading gallery...</p>
      ) : pictures.length === 0 ? (
        <div className="empty-state">
          <p>No pictures in the gallery yet.</p>
          <button type="button" className="btn btn-primary" onClick={handleOpenAdd}>
            Add Your First Picture
          </button>
        </div>
      ) : (
        <main className="gallery-grid">
          {pictures.map((picture) => (
            <PictureCard
              key={picture.id}
              picture={picture}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
            />
          ))}
        </main>
      )}

      {isFormOpen && (
        <PictureForm
          initialData={editingPicture}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingPicture(null);
          }}
        />
      )}
    </div>
  );
}

export default App;

