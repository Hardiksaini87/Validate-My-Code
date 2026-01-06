// File: client/src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import FollowSuggestions from './FollowSuggestions';
import './Dashboard.css';

const mockFollowingPens = [
  { _id: '101', title: 'Portfolio Website', html: '', css: '', js: '', user: { name: 'Sneha', avatar: 'https://i.pravatar.cc/40?img=5' }, likes: 120, createdAt: new Date() },
  { _id: '102', title: 'ToDo App', html: '', css: '', js: '', user: { name: 'Karan', avatar: 'https://i.pravatar.cc/40?img=6' }, likes: 98, createdAt: new Date() },
];

const mockTrendingPens = [
  { _id: '201', title: 'React Navbar', html: '', css: '', js: '', user: { name: 'Riya', avatar: 'https://i.pravatar.cc/40?img=7' }, likes: 150, createdAt: new Date() },
  { _id: '202', title: 'CSS Animation', html: '', css: '', js: '', user: { name: 'Amit', avatar: 'https://i.pravatar.cc/40?img=8' }, likes: 200, createdAt: new Date() },
];

// Activity
const mockActivity = [
  { _id: '301', title: 'Liked Pen', user: { name: 'Rohan', avatar: 'https://i.pravatar.cc/40?img=9' }, createdAt: new Date() },
  { _id: '302', title: 'Commented on Pen', user: { name: 'Anita', avatar: 'https://i.pravatar.cc/40?img=10' }, createdAt: new Date() },
];

// Assets
const mockAssets = [
  { _id: '401', title: 'Logo Image', image: 'https://picsum.photos/seed/401/300/160', createdAt: new Date() },
  { _id: '402', title: 'Background', image: 'https://picsum.photos/seed/402/300/160', createdAt: new Date() },
];

// Bookmarks
const mockBookmarks = [
  { _id: '501', title: 'Bookmark Pen 1', user: { name: 'Sanya', avatar: 'https://i.pravatar.cc/40?img=11' }, createdAt: new Date() },
  { _id: '502', title: 'Bookmark Pen 2', user: { name: 'Vikram', avatar: 'https://i.pravatar.cc/40?img=12' }, createdAt: new Date() },
];

// Challenges
const mockChallenges = [
  { _id: '601', title: '30 Day CSS Challenge', user: { name: 'Maya', avatar: 'https://i.pravatar.cc/40?img=13' }, createdAt: new Date() },
  { _id: '602', title: 'React Mini Projects', user: { name: 'Aman', avatar: 'https://i.pravatar.cc/40?img=14' }, createdAt: new Date() },
];

// Spark
const mockSpark = [
  { _id: '701', title: 'Spark Pen 1', user: { name: 'Ritu', avatar: 'https://i.pravatar.cc/40?img=15' }, createdAt: new Date() },
  { _id: '702', title: 'Spark Pen 2', user: { name: 'Neil', avatar: 'https://i.pravatar.cc/40?img=16' }, createdAt: new Date() },
];


const Dashboard = () => {
    const [snippets, setSnippets] = useState([]);
    const [user, setUser] = useState(null);
    const [activeTab, setActiveTab] = useState('Your Work');
    const navigate = useNavigate();
    const [followingPens, setFollowingPens] = useState([]);
    const [trendingPens, setTrendingPens] = useState([]);

    const fetchTrendingPens = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/trending');
            setTrendingPens(res.data);
        } catch (err) {
            console.error('Error fetching trending pens', err);
        }
    };

useEffect(() => {
    if (activeTab === 'Trending') setTrendingPens(mockTrendingPens);
}, [activeTab]);

useEffect(() => {
    if (activeTab === 'Following') setFollowingPens(mockFollowingPens);
}, [activeTab]);


    useEffect(() => {
        if (activeTab === 'Trending') fetchTrendingPens();
    }, [activeTab]);

    const fetchSnippets = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
        try {
            const res = await axios.get('http://localhost:5000/api/snippets/user', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setSnippets(res.data);
        } catch (err) {
            console.error('Error fetching user snippets', err);
        }
    };

    const fetchUser = async () => {
        const token = localStorage.getItem('token');
        try {
            const res = await axios.get('http://localhost:5000/api/auth/me', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUser(res.data);
        } catch (err) {
            console.error('Error fetching user', err);
        }
    };

    const fetchFollowingPens = async () => {
        const token = localStorage.getItem('token');
        try {
            const res = await axios.get('http://localhost:5000/api/snippets/following-pens', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setFollowingPens(res.data);
        } catch (err) {
            console.error('Error fetching followed pens', err);
        }
    };

    useEffect(() => {
        fetchSnippets();
        fetchUser();
    }, []);

    useEffect(() => {
        if (activeTab === 'Following') fetchFollowingPens();
    }, [activeTab]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    const handleDelete = async (id) => {
        const token = localStorage.getItem('token');
        if (!token) return;
        try {
            await axios.delete(`http://localhost:5000/api/snippets/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setSnippets(prev => prev.filter(snippet => snippet._id !== id));
        } catch (err) {
            console.error('Failed to delete snippet', err);
        }
    };

    const getPreviewSrcDoc = (pen) => {
        return `<!DOCTYPE html>
<html lang='en'>
  <head><style>${pen.css}</style></head>
  <body>
    ${pen.html}
    <script>${pen.js}<\/script>
  </body>
</html>`;
    };

    const handleCreateNewPen = () => {
        navigate('/pen');
    };

    const handleTabClick = (tab) => {
        setActiveTab(tab);
    };

    return (
        <div className="codepen-dashboard">


            <aside className="sidebar">
                <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', marginLeft: '23px', marginBottom: '20px' }}>
                    <h3 style={{ fontSize: 30, color: 'white' }} onClick={() => navigate('/dashboard')}>VMC</h3>
                    <img
                        src="https://blog.codepen.io/wp-content/uploads/2023/09/logo-white.png"
                        alt="CodePen Logo"
                        style={{ height: '28px', width: '30px', marginLeft: '2px', marginTop: '0px', marginBottom: '3px' }}
                    />
                    <h3 style={{ fontSize: 30, color: 'white' }}>DE</h3>
                </div>

                <div className="create-section">
                    <button onClick={handleCreateNewPen}>+ Pen</button>
                    <button disabled>Collection</button>
                </div>

                <nav className="nav-links">
                    {/* <p onClick={() => handleTabClick('Your Work')}>Your Work</p>
                    <p onClick={() => handleTabClick('Following')}>Following</p>
                    <p onClick={() => handleTabClick('Trending')}>Trending</p>
                    <p>Activity</p>
                    <p>Assets</p>
                    <p>Bookmarks</p>
                    <p>Challenges</p>
                    <p>Spark</p> */}
                     {["Your Work","Following","Trending","Activity","Assets","Bookmarks","Challenges","Spark"].map(tab => (
    <p
      key={tab}
      onClick={() => handleTabClick(tab)}
      className={activeTab === tab ? "active" : ""}
    >
      {tab}
    </p>
  ))}
                </nav>

                {/* <div className="follow-suggestions-section">
                    <FollowSuggestions />
                </div> */}
            </aside>

            <main className="main-content">
                <header className="dashboard-header">
                    <div className="dashboard-heading-tabs">
                        <div className="tabs">
                            <button className={activeTab === 'Your Work' ? 'active' : ''} onClick={() => handleTabClick('Your Work')}>Your Work</button>
                            <button className={activeTab === 'Following' ? 'active' : ''} onClick={() => handleTabClick('Following')}>Following</button>
                            <button className={activeTab === 'Trending' ? 'active' : ''} onClick={() => handleTabClick('Trending')}>Trending</button>
                        </div>
                    </div>
                    <div className="search-avatar">
                        <input type="text" placeholder="Search CodePen..." />
                        <div className="avatar">{user?.name?.[0]}</div>
                        <button className="btn btn-sm btn-danger" onClick={handleLogout}>Logout</button>
                    </div>
                </header>


                {/* Show subnav only for "Your Work" or "Trending" */}
                {activeTab === 'Your Work' && (
                    <section className="pen-subnav">
                        <div className="subnav-tabs">
                            <span>Create</span>
                            <span className="active">Pens</span>
                            <span>Collections</span>
                            <span>Deleted</span>
                        </div>
                        <div className="pen-controls">
                            <input placeholder="Search..." />
                            <button>Search</button>
                            <button>Filters</button>
                            <button>Tags</button>
                        </div>
                    </section>
                )}

                {/* YOUR WORK TAB */}
                {activeTab === 'Your Work' && (
                    <section className="pens-grid">
                        {snippets.length === 0 ? (
                            <div className="no-pens">
                                <h4>No Pens.</h4>
                                <button onClick={handleCreateNewPen}>Go make one!</button>
                            </div>
                        ) : (
                            <div className="dashboard-grid">
                                {snippets.map((pen) => (
                                    <div key={pen._id} className="pen-card">
                                        <iframe
                                            srcDoc={getPreviewSrcDoc(pen)}
                                            title={`preview-${pen._id}`}
                                            sandbox="allow-scripts"
                                            frameBorder="0"
                                            height="180"
                                            style={{ width: '100%', borderRadius: '4px', marginBottom: '10px', background: '#fff' }}
                                        />
                                        <div className="pen-card-body">
                                            <h5 className="pen-card-title">{pen.title || 'untitled'}</h5>
                                            <p className="pen-username">{pen.userId?.name}</p>
                                            <p className="pen-card-text">{new Date(pen.createdAt).toLocaleString()}</p>
                                            <div className="pen-card-actions">
                                                <Link to={`/pen/${pen._id}`} className="btn btn-sm btn-outline-light">Open</Link>
                                                <button onClick={() => handleDelete(pen._id)} className="btn btn-sm btn-outline-danger ms-2">Delete</button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                )}

           {/* FOLLOWING & TRENDING */}
{(activeTab === 'Following' || activeTab === 'Trending') && (
  <section className="pens-grid">
    <div className="dashboard-grid horizontal-fit">
      {(activeTab === 'Following' ? mockFollowingPens : mockTrendingPens).map(pen => (
        <div key={pen._id} className="pen-card">
          <div className="pen-thumbnail">
            <img src={`https://picsum.photos/seed/${pen._id}/300/160`} alt={pen.title} />
          </div>
          <div className="pen-card-body">
            <h5>{pen.title}</h5>
            <div className="author">
              <img src={pen.user.avatar} alt={pen.user.name} />
              <span>{pen.user.name}</span>
            </div>
            <div className="likes">❤️ {pen.likes}</div>
            <p style={{fontSize:'12px', color:'#aaa'}}>{new Date(pen.createdAt).toLocaleDateString()}</p>
            <Link to={`/pen/${pen._id}`} className="btn btn-sm btn-outline-light">Open</Link>
          </div>
        </div>
      ))}
    </div>
  </section>
)}

{/* Activity, Assets, Bookmarks, Challenges, Spark */}
{["Activity","Assets","Bookmarks","Challenges","Spark"].includes(activeTab) && (
  <section className="pens-grid">
    <div className="dashboard-grid horizontal-fit">
      {(activeTab === "Activity" ? mockActivity :
        activeTab === "Assets" ? mockAssets :
        activeTab === "Bookmarks" ? mockBookmarks :
        activeTab === "Challenges" ? mockChallenges :
        activeTab === "Spark" ? mockSpark : []
      ).map(card => (
        <div key={card._id} className="pen-card">
          <div className="pen-thumbnail">
            <img src={card.image || `https://picsum.photos/seed/${card._id}/300/160`} alt={card.title} />
          </div>
          <div className="pen-card-body">
            <h5>{card.title}</h5>
            {card.user && (
              <div className="author">
                <img src={card.user.avatar} alt={card.user.name} />
                <span>{card.user.name}</span>
              </div>
            )}
            <p style={{fontSize:'12px', color:'#aaa'}}>{new Date(card.createdAt).toLocaleDateString()}</p>
            <button className="btn btn-sm btn-outline-light">Open</button>
          </div>
        </div>
      ))}
    </div>
  </section>
)}



            </main>
        </div>
    );
};

export default Dashboard;
