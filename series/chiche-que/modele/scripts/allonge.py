# allonge et affine le bas du corps de chiche (sous la main), sans toucher au visage
import sys, numpy as np
from PIL import Image
src,dst=sys.argv[1],sys.argv[2]; Y0=int(sys.argv[4]) if len(sys.argv)>4 else 410; Y1=588; K=float(sys.argv[3]) if len(sys.argv)>3 else 2.2; SXMIN=float(sys.argv[5]) if len(sys.argv)>5 else 0.80; CX=204
im=Image.open(src).convert('RGBA'); A=np.asarray(im).astype(np.float32); H,W=A.shape[:2]
corps_h=Y1-Y0; nouv_h=int(corps_h*K); out_h=H+nouv_h-corps_h
O=np.zeros((out_h,W,4),np.float32); O[:Y0]=A[:Y0]
xs=np.arange(W)
for yo in range(nouv_h):
    u=yo/nouv_h
    # étirement plus fort en haut de la bande (le bas arrondi garde sa forme)
    ys=Y0+corps_h*(u**1.6 if u<1 else 1)
    sx=1-(1-SXMIN)*min(1,u*1.3)
    xsrc=CX+(xs-CX)/sx
    y0=int(ys); fy=ys-y0; y1=min(H-1,y0+1)
    row=A[y0]*(1-fy)+A[y1]*fy
    xi=np.clip(xsrc,0,W-1); x0=np.floor(xi).astype(int); fx=(xi-x0)[:,None]; x1=np.clip(x0+1,0,W-1)
    v=row[x0]*(1-fx)+row[x1]*fx; v[(xsrc<0)|(xsrc>W-1)]=0
    O[Y0+yo]=v
O[Y0+nouv_h:]=A[Y1:]
Image.fromarray(O.clip(0,255).astype(np.uint8),'RGBA').save(dst); print(out_h)
