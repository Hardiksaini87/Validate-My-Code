import React, { useEffect, useState } from 'react';

const Trending = () => {
  const [pens, setPens] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrendingPens = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/trending');
        const data = await res.json();
        setPens(data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch trending pens', err);
        setLoading(false);
      }
    };

    fetchTrendingPens();
  }, []);

  return (
    <div className="container py-5">
      <h2 className="mb-4">Trending Pens</h2>
      {loading ? (
        <p>Loading...</p>
      ) : pens.length === 0 ? (
        <p>No trending pens found.</p>
      ) : (
        <div className="row">
          {pens.map((pen) => (
            <div key={pen._id} className="col-md-4 mb-4">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title">{pen.title || 'Untitled'}</h5>
                  <p className="card-text text-muted">By {pen.userId?.name || 'Unknown'}</p>
                  <p className="card-text"><strong>Likes:</strong> {pen.likes}</p>
                  <a href={`/pen/${pen._id}`} className="btn btn-dark btn-sm">
                    View Pen
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Trending;
