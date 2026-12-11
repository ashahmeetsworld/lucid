# Rebuilding the Act 1 page from scratch (11 Dec 2026, after /tmp was lost)
1. mkdir /tmp/v21 /tmp/hero /tmp/v14 /tmp/v20; cp -r scape/demo/v0.21-src/. /tmp/v21/
2. cp -n scape/demo/v0.19-src/merged/* /tmp/v21/src/   (patch12-18.py, patch_g19/s19.py, r20_head.html, r4_tail.html)
3. cp scape/demo/v0.19-src/merged/{r19.js,r4_tail.html} /tmp/hero/
4. /tmp/v14/ranch14_assets.json = line 448 of scape/demo/old-land/index.html minus "const A = " and the trailing ";"
5. cp this folder's k27.js -> /tmp/v21/src/, build21.sh + make_r21.py -> /tmp/v21/, menu_dng.py -> /tmp/v20/
6. pip install scipy numpy pillow; bash /tmp/v21/build21.sh "Scape · Act 1 (demo v0.27)"
7. python3 scape/demo/v0.20-src/sound/patch_s20.py /tmp/v21/PAGE.html /tmp/v21/FINAL.html  (sound + the black Enter gate)
FINAL.html is the page to publish (~21 MB).
