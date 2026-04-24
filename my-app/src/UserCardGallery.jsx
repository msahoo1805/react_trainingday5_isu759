import { use } from 'react';
import { Suspense } from 'react';
import './UserCardGallery.css';

// Create the promise outside the component so it's stable
const fetchUsers = () => {
  return fetch('https://jsonplaceholder.typicode.com/users')
    .then((res) => {
      if (!res.ok) throw new Error('Failed to fetch users');
      return res.json();
    });
};

const usersPromise = fetchUsers();

function UserCardGallery() {
  // Use the use() hook to handle the Promise
  const users = use(usersPromise);

  return (
    <div className="gallery-container">
      <h1>User Card Gallery</h1>
      <div className="user-gallery">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <div className="profile-section">
              <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}&mouth=smile&eyes=happy`}
                alt={user.name}
                className="profile-photo"
              />
            </div>
            <div className="card-content">
              <h2 className="user-name">Name: <span>{user.name}</span></h2>
              <p className="user-detail">Job Title: <span>{user.company.catchPhrase}</span></p>
              <p className="user-detail">Department: <span>{user.company.name}</span></p>
              <p className="user-detail">Office Phone: <span>{user.phone}</span></p>
              <p className="user-detail">Mobile: <span>{user.phone}</span></p>
              <p className="user-detail">Email: <span>{user.email}</span></p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Wrap with Suspense for better UX while data is loading
export default function UserCardGalleryWithSuspense() {
  return (
    <Suspense fallback={<div className="loading">Loading users...</div>}>
      <UserCardGallery />
    </Suspense>
  );
}
