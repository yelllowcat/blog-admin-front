import { useEffect, useState } from 'react'
import EditablePost from './EditablePost';

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = localStorage.getItem("token");
  useEffect(()=>{
    const fetchData = async () =>{
      try {
        const response = await fetch("http://localhost:3000/posts",{
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
      });

         if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result = await response.json();
        console.log(result)
        setData((result));
      } catch (error) {
        setData(null);
        setError(error)
      }
      finally {
        setLoading(false); 
      }
    }
    fetchData()
  },[token])

  const handlePublish= async (id, published)=>{
     try {
      const response = await fetch('http://localhost:3000/posts/'+id, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`

        },
        body: JSON.stringify({ published: !published }), 

      });

      if (!response.ok) {
        throw new Error('Failed to create user');
      }
      const result = await response.json();
      setData(prevData => prevData.map(post => 
        post.id === result.id ? result : post
      )); 
    } catch (err) {
      console.error(err);
    }
  }

  const handleUpdatePost = async (id, updatedFields) => {
  try {
    const response = await fetch(`http://localhost:3000/posts/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(updatedFields), 
    });

    if (response.ok) {
      const updatedPost = await response.json();
      setData(prev => prev.map(p => p.id === id ? updatedPost : p));
    }
  } catch (err) {
    console.error("Update failed", err);
  }
};

const handleDelete = async (id) =>{
  try{
    const response = await fetch(`http://localhost:3000/posts/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
    });
     if (response.ok) {
      const deletedPost = await response.json();
      console.log(deletedPost.id)
      setData(prev => prev.filter(p => p.id !== id ));
    }
  }
  catch(err)
    {
      console.error("Update failed", err);
    }
}
const handleLogout = async ()=>{
  try {
      const response = await fetch('http://localhost:3000/users/logout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`

        },
      });
      if (response.ok) {
       localStorage.removeItem('token');
       window.location.href = '/'; 
    }
    } catch (err) {
      console.error(err);
    }
}

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;
  return (
  <>
    <h1>Posts</h1>
    <h2>Published</h2>
    <ul>
      {data.filter(p => p.published).map(post => (
        <EditablePost 
          key={post.id} 
          post={post} 
          onUpdate={handleUpdatePost} 
          onTogglePublish={handlePublish} 
          onDelete={handleDelete}
        />
      ))}
    </ul>

    <h2>Not Published</h2>
    <ul>
      {data.filter(p => !p.published).map(post => (
        <EditablePost 
          key={post.id} 
          post={post} 
          onUpdate={handleUpdatePost} 
          onTogglePublish={handlePublish} 
          onDelete={handleDelete}
        />
      ))}
    </ul>
    <a href="/newPost">Add new</a>
    <button onClick={handleLogout}>Log Out</button>
  </>
);
}

export default App
