"""Tempos de cada palavra de uma narração (faster-whisper, local, sem créditos).
Uso: python3 whisper-words.py audio.mp3 saida.json [modelo]"""
import sys, json, subprocess, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel(sys.argv[3] if len(sys.argv) > 3 else 'small', device='cpu', compute_type='int8')
audio = np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout, np.float32)
segs, _ = m.transcribe(audio, language='pt', word_timestamps=True, vad_filter=False, beam_size=5)
words = [{'text': w.word.strip(), 'start': round(w.start, 3), 'end': round(w.end, 3)} for s in segs for w in s.words]
json.dump(words, open(sys.argv[2], 'w'), ensure_ascii=False)
print(len(words), 'palavras')
