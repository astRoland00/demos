# list_wavs.py
import os
import json

folder = "songs"
files = [f for f in os.listdir(folder) if f.endswith(".wav")]
with open("wav-list.json", "w") as f:
    json.dump(files, f)
