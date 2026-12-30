import { MAT, PALETTES, VIEW } from './config.js';

const { width: W, height: H } = VIEW;
const paperWidth = 228;
const paperHeight = 180;
const center = (poly) => ({
  x: poly.reduce((sum, p) => sum + p.x, 0) / poly.length,
  y: poly.reduce((sum, p) => sum + p.y, 0) / poly.length,
});

export class Renderer {
  constructor(canvas) {
    this.ctx = canvas.getContext('2d');
    this.backdrop = document.createElement('canvas');
    this.backdrop.width = W * 2;
    this.backdrop.height = H * 2;
    this.scale = 1;
    this.motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.particles = [];
    this.paintBackdrop();
  }

  resize(ratio) {
    this.scale = ratio;
    this.ctx.canvas.width = Math.round(W * ratio);
    this.ctx.canvas.height = Math.round(H * ratio);
  }

  paintBackdrop() {
    const ctx = this.backdrop.getContext('2d');
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.fillStyle = '#30213f';
    ctx.fillRect(0, 0, W, H);
    const shape = (points, color) => {
      this.path(points.map(([x, y]) => ({ x, y })), ctx);
      ctx.fillStyle = color;
      ctx.fill();
    };
    ctx.fillStyle = '#3b294b';
    ctx.beginPath(); ctx.arc(367, 90, 143, 0, Math.PI * 2); ctx.fill();
    shape([[0, 190], [120, 0], [170, 0], [0, 265]], '#362541');
    shape([[0, 650], [155, 570], [390, 635], [390, 760], [0, 760]], '#392743');
    shape([[0, 730], [240, 650], [390, 700], [390, 760], [0, 760]], '#402b4c');
    ctx.fillStyle = '#e7b9fa20';
    for (let y = 12; y < H; y += 12) {
      for (let x = 3; x < W; x += 12) ctx.fillRect(x, y, 1, 1);
    }
  }

  path(poly, ctx = this.ctx) {
    ctx.beginPath();
    poly.forEach(({ x, y }, i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath();
  }

  box(x, y, w, h, radius, fill, stroke) {
    const ctx = this.ctx;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  }

  label(value, x, y, color = '#debedf', size = 9, align = 'left') {
    const ctx = this.ctx;
    ctx.font = `700 ${size}px system-ui, sans-serif`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(value, x, y);
  }

  mat(game, title) {
    const ctx = this.ctx;
    const { x, y, width, height } = MAT;
    const surface = ctx.createLinearGradient(x, y, x + width, y + height);
    surface.addColorStop(0, '#493654');
    surface.addColorStop(1, '#2a223c');
    ctx.save();
    ctx.shadowColor = '#100b1dbb';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 9;
    this.box(x, y, width, height, 17, '#3e2e4e', '#d4aadc65');
    ctx.restore();
    this.box(x + 12, y + 34, width - 24, height - 69, 9, '#291e39', '#a788b24b');
    ctx.strokeStyle = '#ae89be21';
    ctx.beginPath();
    for (let px = x + 24; px <= x + width - 24; px += 13) {
      ctx.moveTo(px, y + 42);
      ctx.lineTo(px, y + height - 42);
    }
    for (let py = y + 43; py <= y + height - 40; py += 13) {
      ctx.moveTo(x + 20, py);
      ctx.lineTo(x + width - 20, py);
    }
    ctx.stroke();
    this.label('剪 纸 板', x + 15, y + 22);
    this.label(String(game.index + 1).padStart(2, '0'), x + width - 15, y + 22, '#ffc4ae', 10, 'right');
    this.label(title ? '形状预览' : '只剪一条直线', W / 2, y + height - 13, '#e4cae2', 8, 'center');
    ctx.strokeStyle = '#d8b9df70';
    ctx.beginPath();
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const px = W / 2 + sx * 142;
        const py = y + height / 2 + sy * 91;
        ctx.moveTo(px + sx * -8, py);
        ctx.lineTo(px, py);
        ctx.lineTo(px, py + sy * -8);
      }
    }
    ctx.stroke();
  }

  paper(poly, palette) {
    const ctx = this.ctx;
    const [light, mid, dark] = palette;
    ctx.save();
    ctx.translate(0, 5);
    this.path(poly);
    ctx.fillStyle = dark;
    ctx.fill();
    ctx.translate(0, -5);
    this.path(poly);
    ctx.fillStyle = mid;
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = light;
    ctx.globalAlpha = .22;
    for (let y = 12; y < paperHeight; y += 24) {
      for (let x = 12 + ((y / 24) % 2) * 12; x < paperWidth; x += 24) {
        ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    this.path(poly);
    ctx.lineWidth = 2.3;
    ctx.strokeStyle = '#fff4d6';
    ctx.stroke();
    ctx.restore();
  }

  targetCard(game, palette) {
    const ctx = this.ctx;
    this.box(28, 204, 334, 62, 12, '#30233f', '#d3afe755');
    this.box(37, 212, 58, 46, 7, '#20162f', '#be9dca3d');
    ctx.save();
    ctx.translate(42, 216);
    ctx.scale(0.21, 0.21);
    this.path(game.level.sheet);
    ctx.strokeStyle = '#bda0c58f';
    ctx.lineWidth = 4;
    ctx.stroke();
    this.path(game.target);
    ctx.fillStyle = palette[0];
    ctx.fill();
    ctx.restore();
    this.label('目标形状', 108, 230, palette[0], 9);
    this.label('剪下并保留这个形状', 108, 248, '#f3ddef', 12);
  }

  line(a, b, color, dashed = false) {
    const ctx = this.ctx;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = dashed ? 2 : 1.8;
    ctx.lineCap = 'round';
    if (dashed) ctx.setLineDash([5, 6]);
    else {
      ctx.shadowColor = color;
      ctx.shadowBlur = 9;
    }
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    ctx.restore();
  }

  dot(x, y, radius, color) {
    const ctx = this.ctx;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  burst(game) {
    const palette = PALETTES[game.level.tint];
    const [a, b] = game.cut.edge;
    this.particles = Array.from({ length: this.motion ? 33 : 0 }, (_, i) => {
      const t = Math.random();
      return {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
        vx: (Math.random() - .5) * 260,
        vy: -25 - Math.random() * 135,
        size: 2 + Math.random() * 6,
        spin: (Math.random() - .5) * 15,
        color: palette[i % palette.length],
      };
    });
  }

  cutEffects(game, palette) {
    const ctx = this.ctx;
    const t = game.elapsed;
    const { keep, scrap, edge } = game.cut;
    const offcut = center(scrap);
    const retained = center(keep);
    this.paper(keep, palette);
    const fall = this.motion ? t : 0;
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - t * 1.6);
    ctx.translate(offcut.x + Math.sign(offcut.x - retained.x) * 75 * fall, offcut.y + 68 * fall + 255 * fall * fall);
    ctx.rotate(Math.sign(offcut.x - retained.x) * fall * 1.8);
    ctx.translate(-offcut.x, -offcut.y);
    this.paper(scrap, palette);
    ctx.restore();
    if (t < .28) {
      ctx.save();
      ctx.globalAlpha = 1 - t / .28;
      this.line(...edge, '#fff4cf');
      ctx.restore();
    }
    for (const p of this.particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - t * 1.45);
      ctx.translate(p.x + p.vx * t, p.y + p.vy * t + 210 * t * t);
      ctx.rotate(p.spin * t);
      ctx.fillStyle = p.color;
      ctx.fillRect(0, 0, p.size, p.size * .55);
      ctx.restore();
    }
    const popup = game.award ? `+${game.award}${game.combo > 1 ? `  ·  ×${game.combo} 连击` : ''}` : `匹配度 ${game.match}%`;
    const floatY = 126 - fall * 82;
    ctx.save();
    ctx.globalAlpha = Math.min(1, Math.max(0, (1 - t) * 5));
    this.box(37, floatY - 23, 154, 30, 15, '#281731ed', '#ffc9a390');
    this.label(popup, 114, floatY - 4, palette[0], 14, 'center');
    ctx.restore();
  }

  draw(game, time) {
    const ctx = this.ctx;
    ctx.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    ctx.drawImage(this.backdrop, 0, 0, W, H);
    const title = game.phase === 'title';
    const palette = PALETTES[game.level.tint];
    if (!title) this.targetCard(game, palette);
    ctx.save();
    const shake = this.motion && game.cut ? Math.max(0, 1 - game.elapsed * 6) * 3 : 0;
    ctx.translate(Math.sin(time * 65) * shake, Math.cos(time * 49) * shake);
    this.mat(game, title);
    ctx.translate(MAT.paperX, MAT.paperY);
    if (game.cut) {
      this.cutEffects(game, palette);
    } else {
      this.paper(game.level.sheet, palette);
      if (title || game.level.guide) {
        this.path(game.target);
        ctx.fillStyle = '#fff4cf24';
        ctx.fill();
        this.line(...game.level.cut, '#fff9e6', true);
      }
      if (title) {
        const [a, b] = game.level.cut;
        const t = this.motion ? (Math.sin(time * 1.25) + 1) / 2 : .55;
        const x = a.x + (b.x - a.x) * t;
        const y = a.y + (b.y - a.y) * t;
        this.dot(x, y, 8, '#fff6d350');
        this.dot(x, y, 3.5, '#fff7e1');
      }
      if (game.drag) {
        const { a, b } = game.drag;
        this.line(a, b, '#fff7e3');
        this.dot(a.x, a.y, 3, '#fff7e3');
        this.dot(b.x, b.y, 4, '#fff7e3');
      }
    }
    ctx.restore();
  }
}
