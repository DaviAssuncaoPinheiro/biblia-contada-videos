"""Troca trechos refeitos (tools/render_trechos.mjs) no vídeo mudo por corte e emenda, quadro a quadro, e junta o áudio (H.264 bt709, faixa tv).
Uso: python3 tools/troca_trechos.py <video mudo> <pasta dos trechos> <mix.wav> <saida.mp4>"""
import glob, re, subprocess, sys
base, pasta, mix, saida = sys.argv[1:5]
N = int(subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=nb_frames", "-of", "csv=p=0", base]).decode().strip().strip(","))
T = sorted((int(m[1]), int(m[2]), f) for f in glob.glob(pasta + "/t_*.mp4") if (m := re.search(r"t_(\d+)_(\d+)\.mp4$", f)))
P, k = [], 0  # pedaços: (arquivo, primeiro quadro dentro dele, quantos quadros)
for i, (a, b, f) in enumerate(T):
    fim = min(b + 1, T[i + 1][0] if i + 1 < len(T) else N, N)
    if a > k: P.append((base, k, a - k))
    P.append((f, 0, fim - a)); k = fim
if k < N: P.append((base, k, N - k))
assert sum(p[2] for p in P) == N, P
cmd = ["ffmpeg", "-v", "error", "-y"]
for f, ini, n in P: cmd += (["-ss", f"{(ini - .5) / 30:.5f}"] if ini else []) + ["-t", f"{(n + 2) / 30:.5f}", "-i", f]
g = [f"[{i}:v]trim=end_frame={n},setpts=N/30/TB[p{i}]" for i, (_, _, n) in enumerate(P)]
g.append("".join(f"[p{i}]" for i in range(len(P))) + f"concat=n={len(P)}:v=1:a=0,scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p,setparams=range=tv:color_primaries=bt709:color_trc=bt709:colorspace=bt709[v]")
cmd += ["-i", mix, "-filter_complex", ";".join(g), "-map", "[v]", "-map", f"{len(P)}:a", "-c:v", "libx264", "-preset", "faster", "-crf", "20", "-maxrate", "8500k", "-bufsize", "17000k", "-r", "30", "-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-movflags", "+faststart", saida]
subprocess.run(cmd, check=True); print(saida, N, "quadros,", len(T), "trechos trocados")
