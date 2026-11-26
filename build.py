s=open('src.html').read()
lic=open('lic.js').read().replace('__SECRET__',open('secret.txt').read().strip())
s=s.replace('/*LIC*/',lic).replace('/*P2*/',open('p2.js').read()).replace('/*P3*/',open('p3.js').read()).replace('/*P4*/',open('p4.js').read()).replace('/*P5*/',open('p5.js').read()).replace('/*P6*/',open('p6.js').read()).replace('/*P7*/',open('p7.js').read()).replace('/*P8*/',open('p8.js').read()).replace('/*P9*/',open('p9.js').read()).replace('/*P10*/',open('p10.js').read()).replace('/*THEME*/',open('theme.css').read()).replace('__LOGO__',open('logo.b64').read())
open('index.html','w').write(s);print(len(s))
