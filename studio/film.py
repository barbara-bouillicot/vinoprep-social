"""VinoPrep reel renderer.
  python3 film.py test <video> t1 t2 ...   -> out/<video>_<t>.jpg and out/<video>_sheet.jpg
  python3 film.py still <name>             -> out/<name>/01.jpg ... (1080x1350) from SLIDES in stills/<name>.js
  python3 film.py make <video>             -> out/<video>.mp4 (1080x1920, 30 fps, original music)"""
import sys,subprocess,os,re
from playwright.sync_api import sync_playwright
here=os.path.dirname(os.path.abspath(__file__));os.chdir(here);os.makedirs('out',exist_ok=True)
mode,name=sys.argv[1:3];FPS=30
page_name='stills/'+name if mode=='still' else name
def run(fn):
    with sync_playwright() as p:
        b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920});errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto(f'file://{here}/index.html#{page_name}')
        pg.evaluate("Promise.all(['800 20px PF','600 20px MO','800 20px MO'].map(f=>document.fonts.load(f)))")
        if errs: sys.exit('JS error: '+'; '.join(errs))
        return fn(pg)
if mode=='test':
    ts=sys.argv[3:]
    def f(pg):
        for t in ts: pg.evaluate(f'seek({t})');pg.screenshot(path=f'out/{name}_{t}.jpg',type='jpeg',quality=90)
    run(f)
    from PIL import Image
    s=Image.new('RGB',(400*len(ts),711))
    for i,t in enumerate(ts): s.paste(Image.open(f'out/{name}_{t}.jpg').resize((400,711)),(400*i,0))
    s.save(f'out/{name}_sheet.jpg')
elif mode=='still':
    os.makedirs(f'out/{name}',exist_ok=True)
    def f(pg):
        pg.evaluate("S.setAttribute('height',1350);S.setAttribute('viewBox','0 0 1080 1350')")
        n=pg.evaluate('SLIDES.length')
        for i in range(n):
            pg.evaluate(f'S.innerHTML=DEFS+SLIDES[{i}]()');pg.screenshot(path=f'out/{name}/{i+1:02d}.jpg',type='jpeg',quality=95,clip={'x':0,'y':0,'width':1080,'height':1350})
        return n
    n=run(f)
    from PIL import Image
    s=Image.new('RGB',(480*min(n,4),600*-(-n//4)))
    for i in range(n): s.paste(Image.open(f'out/{name}/{i+1:02d}.jpg').resize((480,600)),(480*(i%4),600*(i//4)))
    s.save(f'out/{name}_sheet.jpg')
elif mode=='seg':
    a,z=int(sys.argv[3]),int(sys.argv[4]);o=sys.argv[5]
    def f(pg):
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','17','-preset','veryfast','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-threads','1',o],stdin=subprocess.PIPE)
        for i in range(a,z): pg.evaluate(f'seek({i/FPS})');ff.stdin.write(pg.screenshot(type='jpeg',quality=92))
        ff.stdin.close()
        if ff.wait(): sys.exit('ffmpeg failed')
    run(f)
else:
    end,cuts,pops=run(lambda pg:pg.evaluate('[VIDEO.end,VIDEO.cuts,VIDEO.pops]'))
    n=round(end*FPS);m=n//2;o=[f'out/{name}_a.mp4',f'out/{name}_b.mp4']
    ps=[subprocess.Popen([sys.executable,__file__,'seg',name,str(a),str(z),f]) for a,z,f in((0,m,o[0]),(m,n,o[1]))]
    if any([p.wait() for p in ps]): sys.exit('render failed')
    import music;music.make(f'out/{name}.wav',end,cuts,pops,seed=sum(map(ord,name)))
    open(f'out/{name}.txt','w').write(''.join(f"file '{os.path.basename(f)}'\n" for f in o))
    subprocess.check_call(['ffmpeg','-y','-loglevel','error','-f','concat','-i',f'out/{name}.txt','-i',f'out/{name}.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-15:TP=-1.5','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart',f'out/{name}.mp4'])
    print('done',f'out/{name}.mp4',end,'s')
