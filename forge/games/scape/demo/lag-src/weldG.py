# LAG FIX G: python3 weldG.py <in.html> <out.html>
# The dream colour effect's two shaders are drawn once when the title screen sets the effect up. Some graphics drivers finish building a shader
# only on its first real draw, which would otherwise be a hitch the first time a bad land is walked into. No change to the picture.
import sys
s = open(sys.argv[1], encoding='utf-8').read(); assert 'LAG FIX G' not in s
a = "      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);\n      lutTex = gl.createTexture();"
assert s.count(a) == 1
w = "      for (const k of ['full', 'lite']) { gl.useProgram(progs[k].prog); gl.viewport(0, 0, 1, 1); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } gl.flush();   // LAG FIX G\n"
open(sys.argv[2], 'w', encoding='utf-8').write(s.replace(a, w + a))
