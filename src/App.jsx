
import React from 'react';

function App() {
    const friends = [
        { name: 'Rahul', amount: 2500 },
        { name: 'Amit', amount: 1800 },
        { name: 'Mahesh', amount: 3200 },
        { name: 'Vikas', amount: 1500 }
    ];

    const total = friends.reduce(
        (sum, friend) => sum + friend.amount, 0
    );

    return (
        <div className="container">
            <header>
                <h1>SplitKaro</h1>
                <p>Manage expenses with your friends</p>
            </header>

            <div className="summary">
                <h2>Total Group Expense</h2>
                <h1>₹{total.toLocaleString('en-IN')}</h1>
                <p>Shared between 4 friends</p>
            </div>

            <h2>Friends Contribution</h2>

            <div className="friends">
                {friends.map((friend, index) => (
                    <div className="friend-card" key={index}>
                        <h3>{friend.name}</h3>
                        <p>₹{friend.amount.toLocaleString('en-IN')}</p>
                    </div>
                ))}
            </div>

            <div className="balance">
                <h2>Expense Summary</h2>
                <p>Rahul owes Amit ₹350</p>
                <p>Vikas owes Mahesh ₹500</p>
            </div>

            <footer>
                <p>Built with React & Docker Multi-Stage Build</p>
            </footer>
        </div>
    );
}

export default App;
