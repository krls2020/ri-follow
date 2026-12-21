require("http").createServer((q,s)=>s.end("ri-follow v1\n")).listen(process.env.PORT||8080);
