import {useEffect, useState} from 'react';

function RoomIllustration({name}) {
  return (
    <div className="room-media" aria-hidden="true">
      <svg viewBox="0 0 320 180" className="room-media-svg" role="img" aria-label={name}>
        <rect width="320" height="180" fill="#eff4ff" />
        <rect x="28" y="24" width="264" height="116" rx="8" fill="#ffffff" stroke="#dce6f7" strokeWidth="2" />
        <rect x="92" y="42" width="136" height="54" rx="4" fill="#e5eeff" />
        <rect x="76" y="112" width="168" height="20" rx="6" fill="#d3e4fe" />
        <circle cx="96" cy="146" r="9" fill="#bcc7de" />
        <circle cx="160" cy="146" r="9" fill="#b3121b" fillOpacity="0.8" />
        <circle cx="224" cy="146" r="9" fill="#bcc7de" />
      </svg>
    </div>
  );
}

function PeopleIcon() {
  return (
    <svg className="room-capacity-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export default function Rooms({onBookRoom}) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/rooms')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setRooms(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <p className="status-text">Đang tải danh sách phòng...</p>;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  if (rooms.length === 0) {
    return (
      <div className="empty-state">
        <p>Chưa có phòng họp nào.</p>
      </div>
    );
  }

  return (
    <section aria-label="Danh sách phòng họp">
      <p className="rooms-subtitle">Chọn phòng họp phù hợp và đặt lịch nhanh chóng</p>
      <div className="room-grid">
        {rooms.map((room) => {
          const todayCount = Number(room.todayCount ?? 0);
          return (
            <article key={room.id} className="room-card">
              <div className="room-card-body">
                <RoomIllustration name={room.name} />
                <div className="room-card-header">
                  <h2 className="room-name">{room.name}</h2>
                  <span className={todayCount > 0 ? 'room-badge room-badge-busy' : 'room-badge room-badge-free'}>
                    {todayCount} lịch hôm nay
                  </span>
                </div>
                <p className="room-capacity">
                  <PeopleIcon />
                  <span>Sức chứa: {room.capacity} người</span>
                </p>
              </div>
              <button type="button" className="btn-primary room-book-btn" onClick={() => onBookRoom(room.id)}>
                Đặt phòng này
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
