import sys; sys.path.insert(0,'/home/user/biblia-contada-videos/video/tools')
import el; from concurrent.futures import ThreadPoolExecutor as T
N,SA,C,D='YNOujSUmHtgN6anjqXPf','KbMqd9nQU3VmbdKwrzfS','NvHN9pLXN2C3JhUv7ZCi','S4M4JhZIzYGUlDsYIOow'
L=[('c1',C,'[mocking] [laughs] Cadê a tua força agora?'),('s1',SA,'[whispers] [desperate] Deus... só mais uma vez.'),
('n1',N,'[intense] Esse homem venceu um leão sem nada na mão!'),('c2',C,'[shouting] Somos mil contra um!'),
('s2',SA,'[shouting] [proud] Mil homens! Com uma queixada!'),('d1',D,'[seductive] [softly] De onde vem a tua força?'),
('s3',SA,'[quietly] [vulnerable] Nunca cortei meu cabelo. Se cortar, eu fico fraco.'),('d2',D,'[shouting] Os filisteus vêm sobre ti, Sansão!'),
('n2',N,'[somber] Perdeu a força. Perdeu os olhos.'),('n3',N,'[hopeful] Mas o cabelo voltou a crescer.'),
('s4',SA,'[emotional] [crying] Senhor Deus, lembra de mim.'),('s5',SA,'[shouting] [desperate] Só mais uma vez!'),('n4',N,'[solemn] E Deus respondeu.')]
J=[(k+t,v,x,s) for k,v,x in L for t,s in (('a',11),('b',29))]
J+=[('m1',SA,'[shouting] Sansão! Sansão!',3),('m2',C,'[shouting] Sansão! Sansão!',4),('m3',D,'[shouting] Sansão! Sansão!',5),('m4',N,'[shouting] Sansão! Sansão!',6),('m5','9LwXyqQB0mUwtLRsS227','[shouting] Sansão! Sansão!',7)]
def f(j):
    try: el.tts_ts(j[2],j[1],f'tts/{j[0]}.mp3',model='eleven_v4',seed=j[3]); return j[0]+' ok'
    except Exception as e: return j[0]+' '+str(e)[:200]
with T(4) as p: print(list(p.map(f,J)))
print(el.req('/v1/user/subscription')['character_count'])
