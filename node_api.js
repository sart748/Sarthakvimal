// node_api.js
// Run: npm init -y && npm i express cors body-parser
// node node_api.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get('/api/info', (req, res) => {
  res.json({ok:true, server:'node-express', time: new Date().toISOString()});
});

// Simple CRUD for projects (in-memory)
let projects = [
  {id:1, name:'3D Card'},
  {id:2, name:'Canvas Particles'}
];

app.get('/api/projects', (req,res)=> res.json({projects}));
app.post('/api/projects', (req,res)=> {
  const p = req.body;
  p.id = projects.length + 1;
  projects.push(p);
  res.status(201).json(p);
});

const port = process.env.PORT || 4000;
app.listen(port, ()=> console.log('Node Express API running on port', port));
