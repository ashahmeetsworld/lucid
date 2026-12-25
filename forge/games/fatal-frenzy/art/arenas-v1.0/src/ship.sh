# commit the arena art to forge and copy the hand-over files to the project folder
cd "$(dirname "$0")/.." && P=/mnt/project-files/fatal-frenzy/arenas-v1.0/ && mkdir -p $P/proof && cp arenas.js README.md $P && cp -r out $P && cp proof/* $P/proof/
git add -A . && git commit -qm "Fatal Frenzy arenas: $1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01FfPBR6zKfMS1bA9xx1Ei5m" && for i in 1 2 3 4;do git fetch -q origin forge && git rebase -q FETCH_HEAD && git push -q origin HEAD:forge && break;sleep 2;done;git log -1 --format=%h
