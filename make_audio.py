"""Generate natural German recordings for every speakable text and pack them per level.

Usage: python make_audio.py texts.json voice.onnx out_dir [--only N]
Writes out_dir/audio-a0.js, audio-a1.js, ... : window.AUDIO_PACKS["A1"] = {"text": "<base64 mp3>"}
"""
import base64, json, os, subprocess, sys, tempfile, wave
from piper import PiperVoice
from piper.config import SynthesisConfig

texts_path, model, out_dir = sys.argv[1:4]
only = int(sys.argv[sys.argv.index("--only") + 1]) if "--only" in sys.argv else None
texts = json.load(open(texts_path))
voice = PiperVoice.load(model)
# Slightly slower than natural speed: clearer for beginners.
cfg = SynthesisConfig(length_scale=1.08, noise_scale=0.6, noise_w_scale=0.7)
tmp = tempfile.mkdtemp()
os.makedirs(out_dir, exist_ok=True)
manifest = {}
for level, items in texts.items():
    pack = {}
    for n, text in enumerate(items[:only] if only else items):
        wav = os.path.join(tmp, f"{level}-{n}.wav")
        mp3 = wav[:-4] + ".mp3"
        with wave.open(wav, "wb") as w:
            voice.synthesize_wav(text, w, syn_config=cfg)
        # mono 22.05 kHz, 48 kbps MP3: plays everywhere (Safari included), small, clear for speech.
        # Trim leading silence and add a short fade-in so playback starts cleanly.
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav,
                        "-af", "silenceremove=start_periods=1:start_threshold=-50dB,afade=t=in:d=0.01,apad=pad_dur=0.12",
                        "-ac", "1", "-ar", "22050", "-c:a", "libmp3lame", "-b:a", "48k", mp3], check=True)
        pack[text] = base64.b64encode(open(mp3, "rb").read()).decode()
        manifest[f"{level}-{n}"] = {"text": text, "wav": wav, "mp3": mp3}
    js = ("/* Doğal ses kayıtları: Piper TTS, \"Thorsten\" sesi (CC0). Otomatik üretildi; elle düzenleme. */\n"
          "window.AUDIO_PACKS = window.AUDIO_PACKS || {};\n"
          f"window.AUDIO_PACKS[{json.dumps(level)}] = " + json.dumps(pack, ensure_ascii=False, separators=(",", ":")) + ";\n")
    path = os.path.join(out_dir, f"audio-{level.lower()}.js")
    open(path, "w").write(js)
    print(f"{level}: {len(pack)} clips, {os.path.getsize(path)/1024:.0f} KB -> {path}")
json.dump(manifest, open(os.path.join(tmp, "manifest.json"), "w"), ensure_ascii=False)
print("manifest:", os.path.join(tmp, "manifest.json"))
