# Converte números em dígitos para extenso (pt-BR), para o alinhamento local.
import re, sys
U=['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','catorze','quinze','dezesseis','dezessete','dezoito','dezenove']
D=['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa']
C=['','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos']
def ate999(n):
    if n<20: return U[n]
    if n<100: return D[n//10]+('' if n%10==0 else ' e '+U[n%10])
    if n==100: return 'cem'
    return C[n//100]+('' if n%100==0 else ' e '+ate999(n%100))
def ext(n):
    if n<1000: return ate999(n)
    m,r=divmod(n,1000)
    s=('mil' if m==1 else ate999(m)+' mil')
    if r==0: return s
    return s+(' e ' if r<100 or r%100==0 else ' ')+ate999(r)
def conv(tok):
    m=re.fullmatch(r'(\d+(?:\.\d{3})*)(?:,(\d+))?(%?)([^\w]*)',tok)
    if not m: return tok
    a=int(m.group(1).replace('.','')); s=ext(a)
    if m.group(2): s+=' vírgula '+' '.join(U[int(c)] for c in m.group(2)) if len(m.group(2))>1 else ' vírgula '+U[int(m.group(2))]
    if m.group(3): s+=' por cento'
    return s+m.group(4)
txt=open(sys.argv[1]).read()
print(' '.join(conv(t) for t in txt.split()))
