require('dotenv').config();

const app = require('./app');
const db = require('./config/db');
const { PORT } = require('./config/env');

// Connect DB then start server
db.authenticate()
    .then(() => {
        console.log("🔥 DB Connected Successfully");
        
        // Sync models
        db.sync()
            .then(() => {
                console.log("📦 Database Synced");
                
                app.listen(PORT, () => {
                    console.log(`🚀 Server running on port ${PORT}`);
                });
            })
            .catch(err => console.log("Sync Error: ", err));
    })
    .catch(err => console.log("DB Connection Error: ", err.message));