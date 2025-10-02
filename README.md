# Advanced Animated Portfolio (Single-file frontend + multiple backend files)

## Overview
This bundle includes:
- `frontend.html` — a single-file advanced animated frontend using Tailwind (play CDN), Bootstrap, React (UMD), jQuery, and ES6 modules. Place in VSCode and open in the browser.
- `node_api.js` — Express REST API (port 4000).
- `node_core.js` — minimal Node core HTTP server (port 3001).
- `php_api.php` — PHP OOP REST endpoint (use built-in PHP server on port 8000).
- `python_api.py` — Flask REST API (port 5000).
- `db.sql` — MySQL schema + seed.
- `postman_collection.json` — Postman collection to test APIs.

## How to run (examples)
### Node Express
```
npm init -y
npm i express cors body-parser
node node_api.js
```

### Node core
```
node node_core.js
```

### Python Flask
```
pip install flask flask-cors
python python_api.py
```

### PHP built-in server
```
php -S localhost:8000 php_api.php
```

### MySQL
Import `db.sql` into your MySQL server:
```
mysql -u root -p < db.sql
```

### Postman
Import `postman_collection.json` into Postman and run requests.

## Frontend notes
- `frontend.html` expects the APIs at:
  - Node Express: http://localhost:4000/api/info
  - Python Flask:  http://localhost:5000/api/info
  - PHP OOP:      http://localhost:8000/api/info
- If you prefer different ports, edit the URLs inside the file.

## What's included
- Single-file frontend demo with animations and small React widget.
- Three REST API examples (PHP, Node+Express, Python).
- Node core example and MySQL schema.
- Postman collection for quick testing.

Enjoy — tweak, remix, and ask if you want this converted into separate frontend frameworks (React app, Next.js starter, Angular example, or a Tailwind build pipeline).
