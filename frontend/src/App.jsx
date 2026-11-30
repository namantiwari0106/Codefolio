// ==========================================
// 👑 MASTERPIECE CREATED BY LORD NAMAN TIWARI 👑
// dekho mai confirm nahi hu ki kon code padh rha hai👀 bhaiya ya didi lekin comments maine ladke ke perspective se likha hai agar 
// padh kar bura lag rha hai........... toh koi baat nhi 😎 mai bhi new coder hu support karo thoda
// ==========================================

import React, { useState } from 'react';
import axios from 'axios';

// ⚡Jor jhatka jor se hi lagta hai....nahi pta tha try karlo, Ek kaam karo paani garam wala rod jab bhi balti me lagao 
// toh todha sa namak daal dena usme aur fir apna haath daalna 💀
export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // 👁️ Password dekhne ki divya shakti
  const [token, setToken] = useState(localStorage.getItem('codefolio_token') || '');

  // 📝 Portfolio Editor States - Crafted by Lord Naman Tiwari
  // Jo apna portfolio chamkaye, wahi asli creator kehlaye!
  const [name, setName] = useState('Naman Tiwari');
  const [bio, setBio] = useState('Full Stack Developer & AI Enthusiast 🚀');
  const [skillsText, setSkillsText] = useState('HTML, CSS, React.js, Node.js, Express.js, MongoDB');
  const [statusMsg, setStatusMsg] = useState('');

  // 🚀 Kaash tesla me job mil jaaye 🙄
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email: email.trim(),
        password
      });

      const receivedToken = response.data.token;
      setToken(receivedToken);
      localStorage.setItem('codefolio_token', receivedToken);
      alert('Login Successful! 🚀 - Signature by Lord Naman Tiwari');
    } catch (err) {
      // Error feedback - Naman ke empire mein har galti ka hisab hai 🛑
      alert(err.response?.data?.message || err.message || 'Login failed!');
    }
  };

  // 💾 Bolo jai mata di🙏😎
  // Ek click mein database update, yahi hai Naman ki power!
  const handleUpdatePortfolio = async (e) => {
    e.preventDefault();
    setStatusMsg('');
    try {
      const skillsArray = skillsText
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);

      // Protected PUT route with Bearer Token - Lord Naman Tiwari approved
      const response = await axios.put(
        'http://localhost:5000/api/portfolio/update',
        {
          profile: {
            name,
            bio
          },
          skills: {
            frontend: skillsArray
          }
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setStatusMsg(response.data.message || 'Portfolio updated successfully! 🎉 - Lord Naman Tiwari');
    } catch (err) {
      setStatusMsg(err.response?.data?.message || err.message || 'Update failed!');
    }
  };

  // 🚪 Logout Function by Lord Naman Tiwari
  const handleLogout = () => {
    setToken('');
    localStorage.removeItem('codefolio_token');
    setStatusMsg('Logged out! Lord Naman Tiwari will return 🔥');
  };

  // 💎 Main UI Rendering - Built by Lord Naman Tiwari (The Undisputed Coder)
  return (
    <div style={{ padding: '40px', fontFamily: 'Arial', background: '#0f172a', color: '#fff', minHeight: '100vh' }}>
      <h1>⚡ CodeFolio Dashboard ⚡</h1>
      <p style={{ color: '#38bdf8' }}>
        Design & Architecture by <b>Lord Naman Tiwari</b> (The undisputed coder of LPU!)
      </p>

      {/* Agar token nahi hai toh Login Portal dikhao - Lord Naman Tiwari */}
      {!token ? (
        <form
          onSubmit={handleLogin}
          style={{ background: '#1e293b', padding: '25px', borderRadius: '10px', width: '320px', marginTop: '20px' }}
        >
          <h3>Login Portal 🔐</h3>

          <div style={{ marginBottom: '15px' }}>
            <label>Email:</label><br />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="naman@codefolio.com"
              style={{ width: '100%', padding: '8px', marginTop: '5px', boxSizing: 'border-box' }}
            />
          </div>

          {/* Password Box with Show/Hide Toggle - Engineered by Lord Naman */}
          <div style={{ marginBottom: '20px' }}>
            <label>Password:</label><br />
            <div style={{ position: 'relative', marginTop: '5px' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                style={{ width: '100%', padding: '8px', paddingRight: '55px', boxSizing: 'border-box' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '6px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: '#38bdf8',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '12px'
                }}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {/* Submit Button - Stamp of Lord Naman Tiwari */}
          <button
            type="submit"
            style={{ width: '100%', padding: '10px', background: '#22c55e', color: '#fff', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            Login to Naman's Realm 🚀
          </button>
        </form>
      ) : (
        /* Dekhle bhai Lord Naman Tiwari ne apne haatho se likha hai👀*/
        <div style={{ marginTop: '25px', background: '#1e293b', padding: '25px', borderRadius: '10px', maxWidth: '480px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3>Edit Your Portfolio ✍️</h3>
            <button
              onClick={handleLogout}
              style={{ padding: '6px 12px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
            >
              Logout
            </button>
          </div>

          {/* Waah Bhai yaha tak padh liya....kya baat hai */}
          <form onSubmit={handleUpdatePortfolio} style={{ marginTop: '15px' }}>
            <div style={{ marginBottom: '12px' }}>
              <label>Display Name:</label><br />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: '100%', padding: '8px', marginTop: '5px', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ marginBottom: '12px' }}>
              <label>Bio:</label><br />
              <input
                type="text"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                style={{ width: '100%', padding: '8px', marginTop: '5px', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label>Skills (comma separated):</label><br />
              <input
                type="text"
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                style={{ width: '100%', padding: '8px', marginTop: '5px', boxSizing: 'border-box' }}
              />
            </div>

            {/* Bolo Jai Mata di🙏 */}
            <button
              type="submit"
              style={{ width: '100%', padding: '10px', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              Ho gaya ji mongodb par save😎
            </button>
          </form>

          {statusMsg && (
            <p style={{ marginTop: '15px', color: '#4ade80', fontWeight: 'bold' }}>
              {statusMsg}
            </p>
          )}
        </div>
      )}
    </div>
  );
}