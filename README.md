A real-time file sharing and messaging application built using Node.js, Express, Socket.io, and Multer, allowing users to instantly share files, images, and messages.
All uploaded files are stored securely in the /uploads folder and can be accessed instantly by connected users.
🚀 Features:
🔥 Realtime messaging using Socket.io

📤 File upload & sharing (Images, PDFs, Docs, etc.)

📂 Uploaded files stored in /uploads

👥 Shows connected users in real time

📥 Instant download links for shared files

🌐 Clean, lightweight, and responsive UI

Tech Stack

Backend: Node.js, Express.js

Realtime Engine: Socket.io

File Uploading: Multer

Frontend: HTML, CSS, JavaScript

Database: (Optional — only if you used one)

Folder Structure:

realtime_filesharing/
│── server.js
│── package.json
│── uploads/           # Uploaded files stored here
│── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md

Clone the repository:
git clone https://github.com/your-username/realtime_filesharing.git
cd realtime_filesharing

Install dependencies
npm install

Run the server
npm start

http://localhost:5000

Future Improvements

Authentication system

Private rooms

Limit file types

Cloud storage support (S3, Cloudinary)
