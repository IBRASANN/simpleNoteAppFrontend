const http=require('http');
const options={hostname:'localhost',port:8080,path:'/api/notes',method:'GET',headers:{'Authorization':'Basic '+Buffer.from('alice:wrong').toString('base64')}};
http.get(options,res=>{console.log('status',res.statusCode, res.headers);let body='';res.on('data',c=>body+=c);res.on('end',()=>console.log(body));});
