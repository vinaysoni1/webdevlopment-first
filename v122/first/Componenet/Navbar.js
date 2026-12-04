"use client"
import React from 'react'

export default async function Navbar() {
    const res = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );
    const users = await res.json();

    return (
        <div>
            <h1>Users List</h1>

            {users.map((user) => (
                <div className='box' key={user.id}>
                    <p>{user.name}</p>
                    <p>{user.username}</p>
                    <p>{user.email}</p>
                </div>
            ))}
        </div>
    )
}

// export default Navbar;
