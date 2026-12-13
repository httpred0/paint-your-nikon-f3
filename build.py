import base64,sys,os
d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'web')
s=open(os.path.join(d,'app.html'),encoding='utf8').read()
def tag(i,f): return f'<script type="application/octet-stream" id="{i}">'+base64.b64encode(open(os.path.join(d,f),'rb').read()).decode()+'</script>\n'
s=s.replace('<!--DATA-->',tag('d-decal','decal.png')+tag('d-leather','leather.png')+tag('d-model','f3.glb'))
open(os.path.join(d,'index.html'),'w',encoding='utf8').write(s)
print(os.path.getsize(os.path.join(d,'index.html')))
