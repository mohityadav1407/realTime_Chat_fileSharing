const express = require('express');
const https = require('http'); // Use https module
const fs = require('fs');
const socketIO = require('socket.io');
const multer = require('multer');
const path = require('path');

const app = express();


const server = https.createServer( app); // Use https.createServer

const io = socketIO(server);
const port = 3000;

// Set up static files and views
app.use(express.static(path.join(__dirname, 'public')));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.json()); // Parse JSON requests

// Set up multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

// Routes
app.get('/', (req, res) => {
  // Get the list of uploaded files
  const files = getUploadedFiles();
  // Render the form and display uploaded files
  res.render('index', { files });
});

app.post('/upload', upload.single('file'), (req, res) => {
  // Handle the file upload
  // Broadcast the new file to all connected clients
  io.emit('newFile', { type: 'file', data: req.file.filename });
  res.redirect('/');
});

app.post('/message', (req, res) => {
  const message = req.body.message;
  const senderName = req.body.userName; // Add sender's name to the message
  // Broadcast the new text message to all connected clients
  io.emit('newMessage', { type: 'message', data: message, sender: senderName });
  res.send('Message sent successfully!');
});

// Route to delete all files and messages
app.post('/deleteAll', (req, res) => {
  // Delete all files in the uploads directory
  const uploadsDir = path.join(__dirname, 'public', 'uploads');
  const files = fs.readdirSync(uploadsDir);
  files.forEach(file => {
    fs.unlinkSync(path.join(uploadsDir, file));
  });

  // Broadcast the delete event to all connected clients
  io.emit('deleteAll');

  res.send('All files and messages deleted successfully!');
});

// Socket.io connection
let onlineUsers = 0; // Variable to keep track of online users

io.on('connection', (socket) => {
  console.log('A user connected');
  onlineUsers++; // Increment the online user count

  // Emit the updated online user count to all connected clients
  io.emit('updateOnlineUsers', onlineUsers);

  socket.on('disconnect', () => {
    console.log('User disconnected');
    onlineUsers--; // Decrement the online user count

    // Emit the updated online user count to all connected clients
    io.emit('updateOnlineUsers', onlineUsers);
  });

  socket.on('newUser', (userName) => {
    socket.userName = userName; // Set the user's name as a property of the socket
  });
});

// Helper function to get the list of uploaded files
function getUploadedFiles() {
  const uploadsDir = path.join(__dirname, 'public', 'uploads');
  const files = fs.readdirSync(uploadsDir);
  return files.map(file => ({ type: 'file', data: `/uploads/${file}` }));
}

// Start the server
server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
