import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import CodeMirror from '@uiw/react-codemirror';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import './Editor.css';
import axios from 'axios';
import mainLogo from '../assets/codepen-logo.png';
import { FaHtml5, FaCss3Alt } from "react-icons/fa";
import { IoLogoNodejs } from "react-icons/io5";
import { FiSettings } from 'react-icons/fi';
import { BsCloud, BsBookmark } from 'react-icons/bs';
import { PiGridFourLight } from 'react-icons/pi';

import { html as htmlLang } from '@codemirror/lang-html';
import { css as cssLang } from '@codemirror/lang-css';
import { javascript as jsLang } from '@codemirror/lang-javascript';


function Editor() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [title, setTitle] = useState("Untitled");
    const [htmlCode, setHtmlCode] = useState('');
    const [cssCode, setCssCode] = useState('');
    const [jsCode, setJsCode] = useState('');
    const [userName, setUserName] = useState('');
    const [logs, setLogs] = useState([]);
    const [consoleHeight, setConsoleHeight] = useState(200);
    const iframeRef = useRef(null);


    const consoleRef = useRef(null);
    const isDragging = useRef(false);
    const token = localStorage.getItem('token');

    useEffect(() => {
        if (!token) return navigate('/login');

        axios.get('http://localhost:5000/api/auth/me', {
            headers: { Authorization: `Bearer ${token}` }
        }).then(res => setUserName(res.data.name));
    }, []);

    useEffect(() => {
        if (id) {
            axios.get(`http://localhost:5000/api/snippets/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            }).then(res => {
                const data = res.data;
                setTitle(data.title);
                setHtmlCode(data.html);
                setCssCode(data.css);
                setJsCode(data.js);
            });
        }
    }, [id]);

    useEffect(() => {
        const handleMessage = (e) => {
            if (e.data?.type && e.data?.message) {
                setLogs(prev => [...prev, { type: e.data.type, message: e.data.message }]);
            }
        };
        window.addEventListener('message', handleMessage);
        return () => window.removeEventListener('message', handleMessage);
    }, []);

    useEffect(() => {
  if (!id) return;

  axios
    .get(`http://localhost:5000/api/snippets/${id}`)
    .then((res) => {
      setHtml(res.data.html || "");
      setCss(res.data.css || "");
      setJs(res.data.js || "");
      setTitle(res.data.title || "Untitled");
    })
    .catch((err) => {
      console.error("Error fetching snippet:", err);
    });
}, [id]);


    const handleSave = async () => {
        const payload = { title, html: htmlCode, css: cssCode, js: jsCode };
        try {
            if (id) {
                await axios.put(`http://localhost:5000/api/snippets/${id}`, payload, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            } else {
                const res = await axios.post(`http://localhost:5000/api/snippets`, payload, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                navigate(`/pen/${res.data._id}`);
            }
        } catch (err) {
            console.error('Error saving pen:', err);
        }
    };

    const startDrag = () => {
        isDragging.current = true;
        document.addEventListener('mousemove', onDrag);
        document.addEventListener('mouseup', stopDrag);
    };

    const onDrag = (e) => {
        if (!isDragging.current) return;
        const newHeight = window.innerHeight - e.clientY - 300;
        setConsoleHeight(Math.max(100, newHeight));
    };

    const stopDrag = () => {
        isDragging.current = false;
        document.removeEventListener('mousemove', onDrag);
        document.removeEventListener('mouseup', stopDrag);
    };

    return (
        <div className="editor-container">
            <div className="topbar">
                <div className="left">
                    <img className="logo" src={mainLogo} alt="logo" onClick={() => navigate('/dashboard')} />
                    <div className='top'>
                        <input
                            className="title-input"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    handleSave();
                                }
                            }}
                        />
                        <span className="username">{userName}</span>
                    </div>
                </div>

                <div className="right-button-group">
                    <button className="action-btn blink-on-hover" onClick={handleSave}>
                        <BsCloud size={18} /> Save
                    </button>
                    <button className="action-btn blink-on-hover">
                        <FiSettings size={18} /> Settings
                    </button>
                    <button className="icon-btn blink-on-hover">
                        <PiGridFourLight size={20} />
                    </button>
                    <button className="icon-btn blink-on-hover">
                        <BsBookmark size={18} />
                    </button>
                    <div className="user-avatar-container">
                        <img
                            src="https://assets.codepen.io/t-1/user-default-avatar.jpg?format=auto&version=0&width=80&height=80"
                            alt="User"
                            className="user-avatar blink-on-hover"
                        />
                    </div>
                </div>
            </div>

            <div className="panels">
                <div className="panel html">
                    <div className="panel-header"><span><FaHtml5 style={{ color: "red", fontSize: "23px" }} /> HTML</span></div>
                    {/* <CodeMirror value={htmlCode} extensions={[htmlLang()]} theme="dark"
                        onChange={(value) => setHtml(value)} /> */}
                        <CodeMirror
  value={htmlCode}
  height="100%"
  theme="dark"
  extensions={[]}
  onChange={(value) => setHtmlCode(value)}
  basicSetup={{
    lineNumbers: true,
    highlightActiveLine: true,
    highlightActiveLineGutter: true,
    lineWrapping: false //  Wrap disable
  }}
  style={{
    overflowX: "auto", // Horizontal scroll enable
    whiteSpace: "pre", // Preserve spacing
  }}
/>

                </div>
                <div className="panel css">
                    <div className="panel-header"><span><FaCss3Alt style={{ color: 'rgba(98, 194, 249, 1)', fontSize: '23px' }} /> CSS</span></div>
                    <CodeMirror value={cssCode} extensions={[css()]} theme="dark"
                        onChange={(val) => setCssCode(val)} />
                </div>
                <div className="panel js">
                    <div className="panel-header"><span><IoLogoNodejs style={{ color: 'black', backgroundColor: 'yellow', borderRadius: '20px', fontSize: '23px' }} /> JS</span></div>
                    <CodeMirror value={jsCode} extensions={[javascript()]} theme="dark"
                        onChange={(val) => setJsCode(val)} />
                </div>
            </div>

<div className="output-container">
  <iframe
    ref={iframeRef}
    onLoad={() => {
      const iframe = iframeRef.current;
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.console.log = (...args) => {
          setLogs((prev) => [...prev, { type: 'log', message: args.join(" ") }]);
        };
        iframe.contentWindow.console.error = (...args) => {
          setLogs((prev) => [...prev, { type: 'error', message: args.join(" ") }]);
        };
        iframe.contentWindow.console.warn = (...args) => {
          setLogs((prev) => [...prev, { type: 'warn', message: args.join(" ") }]);
        };
      }
    }}
    srcDoc={`
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      body { margin: 0; padding: 1rem; font-family: sans-serif; }
      ${cssCode}
    </style>
  </head>
  <body>
    ${htmlCode}
    <script>
      try {
        ${jsCode.replace(/<\/script>/g, '<\\/script>')}
      } catch (err) {
        document.body.innerHTML += '<pre style="color: red;">' + err + '</pre>';
      }
    </script>
  </body>
</html>
`}
    title="output"
    sandbox="allow-scripts"
    frameBorder="0"
    className="output-iframe"
    style={{ width: '100%', height: '100%' }}
  />
</div>

            <div
                ref={consoleRef}
                style={{
                    height: consoleHeight,
                    background: '#1e1e1e',
                    color: 'white',
                    overflow: 'auto',
                    position: 'relative',
                    borderTop: '2px solid #444',
                    paddingTop: '10px'
                }}
            >
                <div
                    onMouseDown={startDrag}
                    style={{
                        height: '8px',
                        cursor: 'row-resize',
                        background: '#555',
                        width: '100%',
                        position: 'absolute',
                        top: 0,
                        zIndex: 1
                    }}
                />
                <div style={{ padding: '10px', fontFamily: 'monospace', paddingTop: '20px' }}>
                    {logs.map((log, index) => (
                        <div
                            key={index}
                            style={{
                                whiteSpace: 'pre-wrap',
                                color:
                                    log.type === 'error' ? '#f55' :
                                        log.type === 'warn' ? '#ffa500' :
                                            'white'
                            }}
                        >
                            {log.message}
                        </div>
                    ))}
                </div>
            </div>

            <div className="footer-bar">
                <button className="blink-on-hover">Console</button>
                <button className="blink-on-hover">Assets</button>
                <button className="blink-on-hover">Shortcuts</button>
            </div>
        </div>
    );
}

export default Editor;
