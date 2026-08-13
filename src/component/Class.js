import React, { useState } from 'react';
export default function Class() {
 const [isDarkMode, setIsDarkMode] = useState(false);
 const toggleTheme = () => {
 setIsDarkMode(!isDarkMode);
 };
 const appStyle = {
 backgroundColor: isDarkMode ? '#121212' : '#f5f5f5',
 color: isDarkMode ? '#ffffff' : '#000000',
 minHeight: '100vh',
 display: 'flex',
 flexDirection: 'column',
 alignItems: 'center',
 justifyContent: 'center',
 transition: 'all 0.3s ease'
 };
 return (
 <div style={appStyle}>
 <h1>{isDarkMode ? 'Dark Mode' : 'Light Mode'}</h1>
 <button onClick={toggleTheme}>
 Toggle Theme
 </button>
 </div>