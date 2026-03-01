const http = require('http');
const data = JSON.stringify({text:'<p><br></p>'});
const options = {
  hostname: 'localhost',
  port: 8080,
  path: '/api/notes',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data),
    'Authorization': 'Basic ' + Buffer.from('alice:1234').toString('base64')
  }
};
const req = http.request(options, res => {
  console.log('status', res.statusCode);
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end',() => console.log(body));
});
req.on('error', console.error);
req.write(data);
req.end();
