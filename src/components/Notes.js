import React, { useState, useEffect } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');
  const [expanded, setExpanded] = useState({});

  const credsHeader = () => {
    const headers = {};
    const creds = localStorage.getItem('creds');
    if (creds) headers['Authorization'] = 'Basic ' + btoa(creds);
    return headers;
  };

  const load = async () => {
    const res = await fetch('/api/notes', { headers: credsHeader(), credentials: 'include' });
    console.log('load response status', res.status);
    if (res.status === 401) {
      window.location.href = '/';
      return;
    }
    if (res.ok) {
      const arr = await res.json();
      console.log('loaded notes', arr);
      setNotes(arr);
      // collapse all by default
      const map = {};
      arr.forEach(n => map[n.id] = false);
      setExpanded(map);
    }
  };

  const add = async () => {
    const plain = text.replace(/<[^>]*>/g, '').trim();
    if (!plain) {
      alert('Note cannot be empty');
      return;
    }
    const res = await fetch('/api/notes', {
      method: 'POST',
      headers: { ...credsHeader(), 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ text }),
    });
    if (res.status === 401) {
      window.location.href = '/';
      return;
    }
    if (res.ok) {
      setText('');
      load();
    }
  };

  const del = async (id) => {
    console.log('attempt delete', id);
    if (id === undefined || id === null) {
      alert('Cannot delete note: id is ' + id);
      return;
    }
    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: 'DELETE',
        headers: credsHeader(),
        credentials: 'include',
      });
      console.log('delete response', res.status);
      if (res.status === 401) {
        window.location.href = '/';
        return;
      }
      if (res.status === 404) {
        alert('Note not found or already deleted.');
      } else if (!res.ok) {
        alert('Failed to delete note: ' + res.status);
      } else {
        load();
      }
    } catch (err) {
      console.error('delete exception', err);
      alert('Network error when deleting note');
    }
  };

  const toggle = (id) => {
    setExpanded(e => ({ ...e, [id]: !e[id] }));
  };

  const logout = () => {
    localStorage.removeItem('creds');
    window.location.href = '/signin';
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>My Notes</h2>
        <button className="btn btn-secondary" onClick={logout}>Logout</button>
      </div>
      <div className="mb-3">
        <ReactQuill theme="snow" value={text} onChange={setText} />
      </div>
      <button
        className="btn btn-primary mb-4"
        onClick={add}
        disabled={text.replace(/<[^>]*>/g, '').trim() === ''}
      >
        Add note
      </button>
      <ul className="list-group">
        {notes.map((n) => (
          <li className="list-group-item" key={n.id}>
            <div className="d-flex justify-content-between align-items-start">
              <div onClick={() => toggle(n.id)} style={{ cursor: 'pointer' }}>
                {expanded[n.id] ? '▼' : '▶'} Note {n.id}
                {n.created && (
                  <span className="text-muted ms-2" style={{ fontSize: '0.9rem' }}>
                    ({new Date(n.created).toLocaleString()})
                  </span>
                )}
              </div>
              <button className="btn btn-sm btn-danger" onClick={() => del(n.id)}>
                Delete
              </button>
            </div>
            {expanded[n.id] && (
              <div className="mt-2" dangerouslySetInnerHTML={{ __html: n.text }} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
