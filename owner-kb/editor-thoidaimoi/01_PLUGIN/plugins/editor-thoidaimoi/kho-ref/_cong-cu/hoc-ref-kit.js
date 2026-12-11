// viet-motion · bộ công cụ học REF trong trình duyệt (Pinterest / Instagram), chạy qua Claude in Chrome.
// Tạo window.__K: tìm video, dò vết cắt, làm tờ frame. Chỉ đọc video đang phát trên trang, không tải gì về.
//
// CÁCH NẠP (Pinterest chặn eval trên trang pin → nạp bằng thẻ script từ Blob):
//   1) Một lần mỗi phiên trình duyệt: lưu nguyên văn file này vào sessionStorage:
//        sessionStorage.setItem('__K', <nội dung file này dạng chuỗi>)
//      (viết hàm bằng function(){...}.toString() rồi bọc '(' + ... + ')()' như mẫu trong skill)
//   2) Sau MỖI lần navigate (trang tải lại là mất window.__K):
//        if(!window.__K){ await new Promise((res,rej)=>{ const s=document.createElement('script');
//          s.src=URL.createObjectURL(new Blob([sessionStorage.getItem('__K')],{type:'text/javascript'}));
//          s.onload=res; s.onerror=()=>rej(new Error('blob blocked')); document.head.appendChild(s); }); }
//
// CÁCH DÙNG (mỗi lệnh javascript_tool phải xong trong ~45s):
//   let v = await __K.vid();            // tìm <video> lớn nhất đã sẵn sàng; null thì chờ 1.5–3s rồi gọi lại
//   await __K.scan(300)                 // dò vết cắt thô cả clip (~300 mẫu): {D, cuts, runs, med, p90}
//   await __K.sheet()                   // tờ tổng 30 frame, hiện full màn hình → chụp zoom [0,0,1200,570]
//   await __K.grid(ts, cols, tw)        // tờ frame tại các mốc ts (giây) → chụp theo kích thước trả về
//   const fine = await __K.fine(cands, 0.2)   // tinh chỉnh mốc cắt tới 1/30s quanh các mốc thô
//   await __K.cutsheet(fine.slice(0,8)) // mỗi hàng 1 vết cắt: 4 frame trước | vạch đỏ | 4 frame sau
//
// ĐỌC KẾT QUẢ scan: "cuts" = đỉnh đơn lẻ (cắt cứng); "runs" = cụm mẫu liên tiếp thay đổi mạnh
//   (chuyển cảnh bằng chuyển động liên tục). 0 cuts + ít runs = liền mạch (DẠNG 1).
//   Hai video trùng mốc cắt tới 0.1s = dùng chung một khuôn nhịp.

(function () {
	window.__K = {
		sl: function (ms) {
			return new Promise(function (r) {
				setTimeout(r, ms);
			});
		},
		vid: async function () {
			var v = null;
			for (var i = 0; i < 70; i++) {
				v = Array.prototype.slice
					.call(document.querySelectorAll('video'))
					.filter(function (x) {
						return x.getBoundingClientRect().width > 100;
					})
					.sort(function (a, b) {
						return b.getBoundingClientRect().width - a.getBoundingClientRect().width;
					})[0];
				if (v) break;
				await this.sl(200);
			}
			if (!v) return null;
			for (var j = 0; j < 70 && !(v.duration > 0 && v.videoWidth > 0); j++) await this.sl(200);
			if (!(v.duration > 0)) return null;
			v.pause();
			v.muted = true;
			v.loop = true;
			window.__v = v;
			return v;
		},
		seek: function (t, w) {
			var v = window.__v;
			if (w == null) w = 12;
			return new Promise(function (r) {
				var done = false;
				var fin = function () {
					if (done) return;
					done = true;
					setTimeout(r, w);
				};
				var to = setTimeout(fin, 1500);
				v.addEventListener(
					'seeked',
					function () {
						clearTimeout(to);
						fin();
					},
					{once: true},
				);
				v.currentTime = t;
			});
		},
		small: function () {
			var v = window.__v;
			if (!this._c) {
				var c = document.createElement('canvas');
				c.width = 32;
				c.height = Math.max(8, Math.round((32 * v.videoHeight) / v.videoWidth));
				this._c = c;
				this._g = c.getContext('2d', {willReadFrequently: true});
			}
			this._g.drawImage(v, 0, 0, this._c.width, this._c.height);
			return this._g.getImageData(0, 0, this._c.width, this._c.height).data;
		},
		diff: function (a, b) {
			var s = 0;
			for (var k = 0; k < a.length; k += 4) s += Math.abs(a[k] - b[k]) + Math.abs(a[k + 1] - b[k + 1]) + Math.abs(a[k + 2] - b[k + 2]);
			return s / ((a.length / 4) * 3);
		},
		scan: async function (maxN) {
			var v = window.__v,
				D = v.duration;
			maxN = maxN || 330;
			var step = Math.max(0.1, (D - 0.1) / maxN);
			var prev = null,
				d = [];
			for (var t = 0.03; t < D - 0.04; t += step) {
				await this.seek(t);
				var px = this.small();
				if (prev) d.push([t, this.diff(px, prev)]);
				prev = px;
			}
			var vals = d
				.map(function (x) {
					return x[1];
				})
				.sort(function (a, b) {
					return a - b;
				});
			var med = vals[Math.floor(vals.length / 2)] || 0,
				p90 = vals[Math.floor(vals.length * 0.9)] || 0;
			var T = Math.max(22, med * 5);
			var cuts = [],
				runs = [],
				run = null;
			for (var i = 0; i < d.length; i++) {
				var x = d[i][1],
					a = i > 0 ? d[i - 1][1] : 0,
					b = i < d.length - 1 ? d[i + 1][1] : 0;
				if (x > T) {
					if (x > 2.2 * Math.max(a, b)) cuts.push(+d[i][0].toFixed(2));
					else {
						if (run && i - run.e <= 1) run.e = i;
						else {
							run = {s: i, e: i};
							runs.push(run);
						}
					}
				}
			}
			window.__d = d;
			return {
				D: +D.toFixed(1),
				step: +step.toFixed(2),
				med: +med.toFixed(1),
				p90: +p90.toFixed(1),
				nCut: cuts.length,
				cuts: cuts.join(' '),
				nRun: runs.length,
				runs: runs
					.map(function (r) {
						return d[r.s][0].toFixed(1);
					})
					.join(' '),
			};
		},
		fine: async function (cands, back) {
			var out = [];
			for (var q = 0; q < cands.length; q++) {
				var t0 = cands[q],
					prev = null,
					best = [t0, 0];
				for (var t = Math.max(0.02, t0 - back - 0.04); t <= t0 + 0.05; t += 1 / 30) {
					await this.seek(t);
					var px = this.small();
					if (prev) {
						var dd = this.diff(px, prev);
						if (dd > best[1]) best = [t, dd];
					}
					prev = px;
				}
				out.push(+best[0].toFixed(3));
			}
			return out;
		},
		show: function (c) {
			var o = document.getElementById('__ov');
			if (o) o.remove();
			var ov = document.createElement('div');
			ov.id = '__ov';
			ov.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:2147483647;background:#000;overflow:hidden';
			c.style.cssText = 'display:block;position:absolute;left:0;top:0';
			ov.appendChild(c);
			document.body.appendChild(ov);
		},
		sheet: async function (n) {
			var v = window.__v,
				D = v.duration,
				ar = v.videoWidth / v.videoHeight,
				cols,
				rows;
			if (ar > 1.2) {
				cols = 6;
				rows = 5;
			} else if (ar < 0.8) {
				cols = 10;
				rows = 3;
			} else {
				cols = 8;
				rows = 4;
			}
			n = n || cols * rows;
			var CW = 1200,
				CH = 570,
				tw = CW / cols,
				th = CH / rows;
			var c = document.createElement('canvas');
			c.width = CW;
			c.height = CH;
			var g = c.getContext('2d');
			g.fillStyle = '#000';
			g.fillRect(0, 0, CW, CH);
			g.font = 'bold 12px sans-serif';
			for (var i = 0; i < n; i++) {
				var t = 0.05 + ((D - 0.15) * i) / (n - 1);
				await this.seek(t, 70);
				var x = (i % cols) * tw,
					y = Math.floor(i / cols) * th;
				var s = Math.min(tw / v.videoWidth, th / v.videoHeight),
					w = v.videoWidth * s,
					h = v.videoHeight * s;
				g.drawImage(v, x + (tw - w) / 2, y + (th - h) / 2, w, h);
				g.fillStyle = '#000';
				g.fillRect(x + 1, y + 1, 34, 13);
				g.fillStyle = '#ff0';
				g.fillText(t.toFixed(1), x + 3, y + 12);
			}
			this.show(c);
			return {w: v.videoWidth, h: v.videoHeight};
		},
		grid: async function (ts, cols, tw) {
			var v = window.__v,
				ar = v.videoWidth / v.videoHeight,
				th = Math.round(tw / ar);
			var c = document.createElement('canvas');
			c.width = Math.min(cols, ts.length) * tw;
			c.height = Math.ceil(ts.length / cols) * th;
			var g = c.getContext('2d');
			g.font = 'bold 12px sans-serif';
			for (var i = 0; i < ts.length; i++) {
				await this.seek(ts[i], 80);
				var x = (i % cols) * tw,
					y = Math.floor(i / cols) * th;
				g.drawImage(v, x, y, tw, th);
				g.fillStyle = '#000';
				g.fillRect(x + 1, y + 1, 40, 13);
				g.fillStyle = '#ff0';
				g.fillText(ts[i].toFixed(2), x + 3, y + 12);
			}
			this.show(c);
			return [c.width, c.height];
		},
		cutsheet: async function (cuts, offs) {
			var v = window.__v;
			offs = offs || [-0.4, -0.2, -0.1, -0.034, 0.001, 0.067, 0.167, 0.367];
			var ar = v.videoWidth / v.videoHeight;
			var port = ar < 0.8;
			var groups = port ? 2 : 1;
			var GW = port ? 596 : 1200;
			var bar = 8;
			var tw = Math.floor((GW - bar) / offs.length);
			var th = Math.round(tw / ar);
			var rows = Math.ceil(cuts.length / groups);
			var c = document.createElement('canvas');
			c.width = 1200;
			c.height = rows * th;
			var g = c.getContext('2d');
			g.fillStyle = '#000';
			g.fillRect(0, 0, c.width, c.height);
			g.font = 'bold 11px sans-serif';
			var half = offs.filter(function (o) {
				return o < 0;
			}).length;
			for (var i = 0; i < cuts.length; i++) {
				var gx = (i % groups) * (GW + 8),
					gy = Math.floor(i / groups) * th;
				for (var k = 0; k < offs.length; k++) {
					var t = Math.max(0, cuts[i] + offs[k]);
					await this.seek(t, 60);
					var x = gx + k * tw + (offs[k] > 0 ? bar : 0);
					g.drawImage(v, x, gy, tw, th);
					g.fillStyle = offs[k] > 0 ? '#ff5' : '#5ff';
					g.fillText((offs[k] > 0 ? '+' : '') + offs[k].toFixed(2), x + 2, gy + 11);
				}
				g.fillStyle = 'red';
				g.fillRect(gx + half * tw, gy, bar, th);
				g.fillStyle = '#fff';
				g.fillText('#' + (i + 1) + ' @' + cuts[i].toFixed(2), gx + 2, gy + th - 3);
			}
			this.show(c);
			return [c.width, c.height];
		},
		meta: function () {
			var h = document.querySelector('h1');
			var who =
				Array.prototype.slice
					.call(document.querySelectorAll('a[href]'))
					.map(function (a) {
						return a.getAttribute('href');
					})
					.filter(function (x) {
						return /^\/[A-Za-z0-9_]+\/$/.test(x) && x !== '/vietnguyenduc795/';
					})[0] || '';
			return {t: (h ? h.innerText : '').slice(0, 70), who: who};
		},
	};
})();
