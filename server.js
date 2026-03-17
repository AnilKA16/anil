const http = require('http');
const firstserver = http.createServer(function(userreq,serverres){serverres.end("Hello user")});
firstserver.listen(5000,callback);

