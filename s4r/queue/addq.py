"""addq.py CAPTIONS.txt video_repo_path id  -> appends an entry to s4r/queue/queue.json (parsed IG / X / YT blocks)."""
import json, sys, re, os
Q = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'queue.json')
txt = open(sys.argv[1], encoding='utf-8-sig').read().replace('\r\n', '\n')
parts = re.split(r'=+ .*?(INSTAGRAM|X|YOUTUBE) =+\n', txt)
d = {parts[i]: parts[i + 1].strip() for i in range(1, len(parts), 2)}
yt = d['YOUTUBE']; title = re.search(r'Title:\n(.+)', yt).group(1).strip(); desc = yt.split('Description:\n', 1)[1].strip()
q = json.load(open(Q)) if os.path.exists(Q) else []
q = [e for e in q if e['id'] != sys.argv[3]]
q.append(dict(id=sys.argv[3], url='https://raw.githubusercontent.com/deepmaker0/controprova-media/main/' + sys.argv[2],
              ig=d['INSTAGRAM'], x=d['X'], yt_title=title, yt=desc, ig_done=False, x_done=False, yt_done=False))
json.dump(q, open(Q, 'w'), ensure_ascii=False, indent=1); print(sys.argv[3], title, len(q))
