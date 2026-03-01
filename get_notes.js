const http=require('http');
const options={hostname:'localhost',port:8080,path:'/api/notes',method:'GET',headers:{'Authorization':'Basic '+Buffer.from('alice:1234').toString('base64')}};
http.get(options,res=>{let b='';res.on('data',c=>b+=c);res.on('end',()=>console.log(res.statusCode,b));});
