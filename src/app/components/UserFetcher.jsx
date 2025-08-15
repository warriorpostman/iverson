// Create a React component called UserFetcher which fetches a user from the following URL: http://localhost:5117/api/user/123, and parses a JSON response that has the fields FirstName, LastName, and Id. Render those response values in the component in a div with each field in a child div. Precede each of the child divs with labels "First Name:", "Last Name:", and "Id:". If the fetch fails, render an error message in a div with the class "error-message".
'use client';
import React, { useEffect, useState } from 'react'; 
import './UserFetcher.css';

const UserFetcher = () => {
    const [user, setUser] = useState(null);
    const [error, setError] = useState(null);
    const [url, setUrl] = useState('http://localhost:5117/api/user/123');

    useEffect(() => {
        if (user === null || error === null) {
            fetch(url)
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = response.json();
                data.then((userData) => {
                    setUser(userData);
                    console.log('User data fetched:', userData);
                })
                .catch((err) => {
                    console.error('Fetch error:', err);
                    setError(err.message);
                });
            }).catch((err) => {
                console.log(err);
                setError(err.message);
            });
        }
    }, [url]);
    
    if (error) {
        return <div className="error-message">Error: {error}</div>;
    }
    
    if (!user) {
        return <div>Loading...</div>;
    }
    
    return (
        <div className="user-fetcher">
            <p>Instrumenting a <code>useEffect</code> hook to fetch a user info from web service.</p>
            <div>First Name: {user.firstName}</div>
            <div>Last Name: {user.lastName}</div>
            <div>Id: {user.id}</div>
        </div>
    );
    }
export default UserFetcher;