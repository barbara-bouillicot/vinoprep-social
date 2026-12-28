"""Original background music and sound effects, no licence needed."""
import numpy as np,wave
def make(path,D,cuts,pops,seed=3):
    sr=48000;n=int(sr*D);L=np.zeros(n+sr*3);R=L.copy();rng=np.random.default_rng(seed);tr=[0,2,-2,3,-3][seed%5];b=[.6,.56,.63][seed%3]
    prog=[[(48,[60,64,67,71]),(45,[57,60,64,67]),(41,[57,60,65,69]),(43,[59,62,67,69])],[(41,[57,60,65,69]),(43,[59,62,67,69]),(48,[60,64,67,71]),(45,[57,60,64,67])]][seed%2]
    def add(x,t,g=1,pan=0):
        i=int(t*sr);x=x[:len(L)-i];L[i:i+len(x)]+=x*g*(1-pan);R[i:i+len(x)]+=x*g*(1+pan)
    def pl(f,d=1.1):
        t=np.arange(int(sr*d))/sr;return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-6*t)+.12*np.sin(6*np.pi*f*t)*np.exp(-12*t))*np.exp(-4.2*t)*np.minimum(1,t/.004)
    m=lambda k:440*2**((k+tr-69)/12)
    ch=prog
    bar=0
    while bar*4*b<D-.3:
        r,c=ch[bar%4]
        for j,(o,k) in enumerate([(0,0),(.5,2),(1.5,1),(2,3),(2.5,2),(3.5,1)]):
            if bar*4*b+o*b<D-.5: add(pl(m(c[k]+12)),bar*4*b+o*b,.10,(-1)**j*.25)
        for o in(0,2.5):
            if bar*4*b+o*b<D-.6: add(pl(m(r),.9),bar*4*b+o*b,.22)
        for o in range(4):
            t=bar*4*b+o*b
            if t<D-.5:
                q=np.arange(int(.05*sr))/sr;add(rng.standard_normal(len(q))*np.exp(-q*110),t+b/2,.03)
        bar+=1
    def popp(t,f=520):
        q=np.arange(int(.12*sr))/sr;add(np.sin(2*np.pi*(f*q+900*q*q))*np.exp(-q*38),t,.28)
    def wh(t):
        q=np.arange(int(.45*sr))/sr;x=rng.standard_normal(len(q));x=np.convolve(x,np.ones(14)/14,'same');add(x*np.sin(np.pi*q/.45)**2,t-.22,.22)
    for t in cuts:wh(t)
    for i,t in enumerate(pops):popp(t,[500,620,680,560][i%4])
    x=np.stack([L[:n],R[:n]],1);x[-int(.6*sr):]*=np.linspace(1,0,int(.6*sr))[:,None];x*=.7/abs(x).max()
    w=wave.open(path,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())