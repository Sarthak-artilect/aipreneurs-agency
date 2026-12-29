# Static server with Range support (python http.server has none; browsers need it to seek in video).
import os, sys, http.server, socketserver
ROOT=sys.argv[1]; PORT=int(sys.argv[2])
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self,*a,**k): super().__init__(*a, directory=ROOT, **k)
    def log_message(self,*a): pass
    def send_head(self):
        path=self.translate_path(self.path)
        if os.path.isdir(path): path=os.path.join(path,'index.html')
        if not os.path.exists(path): self.send_error(404); return None
        rng=self.headers.get('Range'); size=os.path.getsize(path); ctype=self.guess_type(path)
        f=open(path,'rb')
        if rng and rng.startswith('bytes='):
            a,b=rng[6:].split('-'); a=int(a) if a else 0; b=int(b) if b else size-1; b=min(b,size-1)
            self.send_response(206); self.send_header('Content-Range',f'bytes {a}-{b}/{size}'); self.send_header('Content-Length',str(b-a+1))
            self.send_header('Accept-Ranges','bytes'); self.send_header('Content-Type',ctype); self.end_headers(); f.seek(a); self.range=(a,b); return f
        self.send_response(200); self.send_header('Content-Length',str(size)); self.send_header('Accept-Ranges','bytes'); self.send_header('Content-Type',ctype); self.end_headers(); self.range=None; return f
    def copyfile(self, src, dst):
        if getattr(self,'range',None): a,b=self.range; dst.write(src.read(b-a+1))
        else: super().copyfile(src,dst)
class S(socketserver.ThreadingTCPServer): allow_reuse_address=True; daemon_threads=True
S(('127.0.0.1',PORT),H).serve_forever()
