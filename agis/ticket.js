/* AGIS 2027 — billet avec code QR (partagé par reservation.html et billet.html) */
window.AGIS = (function () {
  const BASE = 'https://racines-ia.github.io/agis/';
  const ORGA_WA = '243981475141';
  function billetUrl(t, k) { return BASE + 'billet.html?t=' + encodeURIComponent(t) + '&k=' + encodeURIComponent(k); }
  function qr(text) { const q = qrcode(0, 'M'); q.addData(text); q.make(); return q; }
  function qrSvg(text) { return qr(text).createSvgTag({ cellSize: 6, margin: 2, scalable: true }); }
  function chaineUrl(lien, nom, ticket) {
    if (lien) return lien;
    const msg = 'Bonjour, je viens de réserver ma place pour la conférence AGIS 2027 (' + ticket + ' · ' + nom + '). Merci de m\'ajouter à la chaîne WhatsApp AGIS 2027.';
    return 'https://wa.me/' + ORGA_WA + '?text=' + encodeURIComponent(msg);
  }
  function save(d) { try { localStorage.setItem('agis_billet', JSON.stringify(d)); } catch (e) {} }
  function saved() { try { return JSON.parse(localStorage.getItem('agis_billet') || 'null'); } catch (e) { return null; } }
  /* image PNG du billet à télécharger */
  function downloadPng(d) {
    const W = 720, H = 1080, c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    g.fillStyle = '#120806'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#FFF1E2'; roundRect(g, 40, 40, W - 80, H - 80, 32); g.fill();
    g.fillStyle = '#FF8A1F'; roundRect(g, 40, 40, W - 80, 150, 32); g.fill(); g.fillRect(40, 140, W - 80, 50);
    g.fillStyle = '#120806'; g.textAlign = 'center';
    g.font = '900 44px Cinzel, Georgia, serif'; g.fillText('AGIS 2027', W / 2, 110);
    g.font = '700 22px Manrope, sans-serif'; g.fillText('Conférence · Entrer dans l\'accomplissement', W / 2, 155);
    const q = qr(billetUrl(d.ticket, d.cle)), n = q.getModuleCount(), size = 420, cell = size / (n + 4), x0 = (W - size) / 2, y0 = 230;
    g.fillStyle = '#FFFFFF'; g.fillRect(x0, y0, size, size); g.fillStyle = '#120806';
    for (let r = 0; r < n; r++) for (let col = 0; col < n; col++) if (q.isDark(r, col)) g.fillRect(x0 + (col + 2) * cell, y0 + (r + 2) * cell, Math.ceil(cell), Math.ceil(cell));
    g.font = '800 40px Manrope, sans-serif'; g.fillText(d.ticket, W / 2, 710);
    g.font = '800 30px Manrope, sans-serif'; g.fillText(d.nom, W / 2, 770);
    g.font = '600 24px Manrope, sans-serif'; g.fillStyle = '#6B3A22';
    g.fillText(d.places + (d.places > 1 ? ' places' : ' place'), W / 2, 812);
    g.fillText('Samedi 06 février 2027 · 16h30', W / 2, 880);
    g.fillText('Église Parole de Vérité Kimbuala', W / 2, 916);
    g.fillText('N°42, av. Makabi, Q/ Kimbwala · Réf. Hôpital Ceplanut', W / 2, 952);
    g.font = '700 20px Manrope, sans-serif'; g.fillStyle = '#B5470B';
    g.fillText('Présente ce code QR à l\'accueil · Cité des Prieurs', W / 2, 1000);
    const a = document.createElement('a'); a.download = 'billet-' + d.ticket + '.png'; a.href = c.toDataURL('image/png'); a.click();
  }
  function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  return { billetUrl, qrSvg, chaineUrl, save, saved, downloadPng };
})();
