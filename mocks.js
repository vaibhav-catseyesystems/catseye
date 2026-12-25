// Interactive product previews. All names and figures are sample data.
const MOCKS = {};
{
  const wave = (i, k) => Math.abs(Math.sin(i * 12.9898 + k * 4.1) * 43758.5453) % 1;

  const hairs = Array.from({ length: 24 }, (_, i) => {
    const x = 40 + (i % 6) * 104 + wave(i, 1) * 50, y = 150 + Math.floor(i / 6) * 100 + wave(i, 2) * 40;
    const len = 110 + wave(i, 3) * 90, lean = -50 + wave(i, 4) * 110, w = 4 + wave(i, 5) * 7;
    return { x, y, ex: x + lean, ey: y - len, cx: x + lean * 0.1, cy: y - len * 0.6, w };
  });
  const metrics = {
    Density: ['164', 'hairs per cm²', [30, 48, 72, 90, 64, 40, 22]],
    Thickness: ['68', 'µm on average', [14, 32, 58, 84, 92, 50, 20]],
    Growth: ['0.34', 'mm a day', [22, 40, 66, 78, 70, 58, 44]],
  };
  const marks = {
    Density: hairs.map((h) => `<circle cx="${h.x}" cy="${h.y}" r="13"/>`).join(''),
    Thickness: hairs.map((h) => `<path d="M${h.cx - 19} ${(h.y + h.cy) / 2}h${38 + h.w}m-${38 + h.w}-8v16m${38 + h.w}-16v16"/>`).join(''),
    Growth: hairs.map((h) => `<path d="M${h.x + 14} ${h.y}L${h.ex + 14} ${h.ey}"/><circle cx="${h.ex + 14}" cy="${h.ey}" r="5"/>`).join(''),
  };
  const reading = (m) => `<p class="big">${metrics[m][0]}</p><p>${metrics[m][1]}</p><div class="bars" aria-hidden="true">${metrics[m][2].map((v) => `<i style="height:${v}%"></i>`).join('')}</div><p class="dim">Spread across the sample</p>`;
  MOCKS.caslite = () => `<div class="mock m-caslite"><div class="scope"><svg viewBox="0 0 660 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Magnified scalp with measured hairs">
      <defs><radialGradient id="skin"><stop offset="0" stop-color="#f6cdb2"/><stop offset="1" stop-color="#d99a78"/></radialGradient></defs><rect width="660" height="520" fill="url(#skin)"/>
      <g fill="#c07f5e" opacity=".5">${hairs.map((h) => `<ellipse cx="${h.x}" cy="${h.y + 3}" rx="${h.w + 7}" ry="${h.w * 0.5 + 4}"/>`).join('')}</g>
      <g fill="none" stroke="#33190f" stroke-linecap="round">${hairs.map((h) => `<path stroke-width="${h.w}" d="M${h.x} ${h.y}Q${h.cx} ${h.cy} ${h.ex} ${h.ey}"/>`).join('')}</g>
      <g class="marks" fill="none" stroke="#fff" stroke-width="3">${marks.Density}</g></svg></div>
    <div class="side"><p class="dim">Sample 04, crown</p><div class="tabs" role="group" aria-label="Measurement">${Object.keys(metrics).map((m, i) => `<button data-metric="${m}" aria-pressed="${!i}">${m}</button>`).join('')}</div><div class="reading" aria-live="polite">${reading('Density')}</div></div></div>`;

  const trips = [['7R-20418', 'Pune', 'Out for delivery', 78, 0], ['7R-20431', 'Nashik', 'At Vashi hub', 96, 1], ['7R-20440', 'Surat', 'In transit', 52, 0], ['7R-20457', 'Thane', 'Picked up', 18, 0], ['7R-20462', 'Nagpur', 'In transit', 91, 1]];
  const tripRows = (only) => trips.filter((t) => !only || t[4]).map(([id, to, state, used, late]) => `<li class="${late ? 'late' : ''}"><span><b>${id}</b>${to}</span><span>${state}</span><span class="tat"><i style="width:${used}%"></i></span></li>`).join('');
  const nodes = [[80, 90, 'Surat'], [240, 60, 'Nashik'], [345, 170, 'Nagpur'], [70, 370, 'Thane'], [310, 420, 'Pune']];
  MOCKS.rights = () => `<div class="mock m-rights"><svg class="net" viewBox="0 0 420 480" role="img" aria-label="Diagram of parcels moving between a hub and five branches">
      ${nodes.map(([x, y], i) => `<path id="r${i}" d="M200 240Q${(200 + x) / 2 + (i % 2 ? 26 : -26)} ${(240 + y) / 2 - 26} ${x} ${y}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/><circle r="7" fill="#ffcf4a"><animateMotion dur="${4 + i * 0.8}s" repeatCount="indefinite" path="M200 240Q${(200 + x) / 2 + (i % 2 ? 26 : -26)} ${(240 + y) / 2 - 26} ${x} ${y}"/></circle>`).join('')}
      ${nodes.map(([x, y, n]) => `<circle cx="${x}" cy="${y}" r="11" fill="#d9cbf5"/><text x="${x}" y="${y + 36}">${n}</text>`).join('')}
      <circle cx="200" cy="240" r="25" fill="#fff"/><circle cx="200" cy="240" r="10" fill="#3f1c78"/><text x="200" y="296" font-weight="600">Navi Mumbai hub</text></svg>
    <div class="side"><div class="tabs" role="group" aria-label="Filter shipments"><button data-late="" aria-pressed="true">All shipments</button><button data-late="1" aria-pressed="false">Close to deadline</button></div><ul class="rows">${tripRows(false)}</ul><p class="dim">Bars show turnaround time used</p></div></div>`;

  const docs = [['Lease agreement, Mahape office', 'Contracts', 'Keep until 2031'], ['Vendor invoice 1182', 'Finance', 'Keep until 2034'], ['Employee handbook, version 6', 'People', 'Current'], ['GST return, second quarter', 'Finance', 'Keep until 2034'], ['Vendor contract, packaging', 'Contracts', 'Keep until 2029'], ['Visitor register 2017', 'Facilities', 'Ready to dispose'], ['Insurance policy, warehouse', 'Contracts', 'Renew in March'], ['Audit report 2025', 'Finance', 'Keep until 2035']];
  const docRows = (q) => {
    const hits = docs.filter((d) => d.join(' ').toLowerCase().includes(q.trim().toLowerCase()));
    return hits.length ? hits.slice(0, 6).map((d) => `<li><svg viewBox="0 0 24 30" aria-hidden="true"><path d="M2 2h14l6 6v20H2z" fill="#fff" stroke="#1d3440" stroke-width="2"/><path d="M6 13h12M6 18h12M6 23h7" stroke="#1d3440" stroke-width="2"/></svg><span><b>${d[0]}</b>${d[1]}</span><em class="${/dispose/.test(d[2]) ? 'hot' : ''}">${d[2]}</em></li>`).join('') : '<li>No records match. Try “invoice” or “lease”.</li>';
  };
  MOCKS.titanium = () => `<div class="mock m-titanium"><label>Search records<input type="search" class="find" placeholder="Try vendor, finance or dispose" autocomplete="off"></label><ul class="rows docs" aria-live="polite">${docRows('')}</ul></div>`;

  const week = [['Client portal', [3, 5, 2, 4, 3], '#4b3a00'], ['Support requests', [2, 1, 3, 1, 2], '#c98a00'], ['Planning', [2, 1, 2, 2, 1], '#ffffff']];
  MOCKS.howl = () => `<div class="mock m-howl"><div class="now"><span><b>Client portal</b>Fix invoice export</span><time class="clock" data-s="5047">1:24:07</time><button class="timer" aria-pressed="true">Pause</button></div>
    <div class="week">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, i) => { const sum = week.reduce((n, w) => n + w[1][i], 0); return `<div><div class="col">${week.map((w) => `<i style="height:${w[1][i] * 11}%;background:${w[2]}" title="${w[0]}, ${w[1][i]} hours"></i>`).join('')}</div><b>${d}</b><span>${sum} h</span></div>`; }).join('')}</div>
    <p class="keys">${week.map((w) => `<span><i style="background:${w[2]}"></i>${w[0]}</span>`).join('')}</p></div>`;

  const faces = {
    Customer: `<div class="who"><span class="face" aria-hidden="true">MK</span><p><b>Meera K.</b>Customer since 2023, 14 orders</p></div><ol class="line"><li><b>Left a cart</b>Tuesday, 18:20</li><li class="auto"><b>Reminder sent</b>Automatic, two hours later</li><li><b>Placed the order</b>Tuesday, 21:05</li><li class="auto"><b>Points added</b>Automatic, now 1,240</li></ol><p class="chips"><span>Repeat buyer</span><span>Kitchen</span><span>Evening shopper</span></p>`,
    'AI listing': `<div class="made"><svg aria-hidden="true"><use href="#kettle"/></svg><div><p class="dim">Draft, waiting for approval</p><p class="big2">Red enamel stovetop kettle</p><p>A rounded kettle with a wide, steady base and a tall handle that stays clear of the steam.</p></div></div><ul class="rows"><li><span>Category</span><b>Kitchen, kettles</b></li><li><span>Finish</span><b>Glossy enamel</b></li><li><span>Keywords</span><b>red kettle, tea</b></li></ul>`,
  };
  MOCKS.eqomos = () => `<div class="mock m-eqomos"><div class="tabs" role="group" aria-label="View">${Object.keys(faces).map((f, i) => `<button data-face="${f}" aria-pressed="${!i}">${f}</button>`).join('')}</div><div class="faces">${faces.Customer}</div></div>`;

  const stages = {
    Registered: ['128', [['Board minutes, November', 'Added today'], ['Supplier audit file', 'Added yesterday'], ['Site inspection notes', 'Added on Monday']]],
    Active: ['2,460', [['Employee files, 2025 intake', 'Used today'], ['Lease records', 'Used last week'], ['Tax filings, current year', 'Used last week']]],
    Retained: ['9,312', [['Invoices, 2021', 'Keep until 2029'], ['Closed contracts, 2020', 'Keep until 2028'], ['Safety reports, 2019', 'Keep until 2027']]],
    Closed: ['317', [['Visitor logs, 2016', 'Approved for disposal'], ['Old price lists', 'Disposed in October'], ['Duplicate scans', 'Disposed in October']]],
  };
  const stage = (s) => `<p class="big">${stages[s][0]}</p><p>records at this stage</p><ul class="rows">${stages[s][1].map(([a, b]) => `<li><b>${a}</b><span class="dim">${b}</span></li>`).join('')}</ul>`;
  MOCKS.rms = () => `<div class="mock m-rms"><div class="life" role="group" aria-label="Record stage">${Object.keys(stages).map((s) => `<button data-stage="${s}" aria-pressed="${s === 'Retained'}">${s}</button>`).join('')}</div><div class="stagebox" aria-live="polite">${stage('Retained')}</div></div>`;

  const answers = ['Mercury', 'Venus', 'Mars'];
  MOCKS.examiner = () => `<div class="mock m-examiner"><div class="course"><p><b>The solar system</b></p><ol><li class="ok">Our star</li><li class="ok">Rocky planets</li><li class="on">Checkpoint</li><li>Gas giants</li><li>Final test</li></ol></div><div class="side"><p class="dim">Question 3 of 5</p><p class="big2">Which planet is the hottest?</p><div class="answers">${answers.map((a) => `<button data-answer="${a}">${a}</button>`).join('')}</div><p class="told" role="status">Choose an answer.</p></div></div>`;

  const press = (b) => { for (const x of b.parentNode.children) x.setAttribute('aria-pressed', x === b); };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.mock button');
    if (!b) return;
    const m = b.closest('.mock');
    if (b.dataset.metric) { press(b); m.querySelector('.marks').innerHTML = marks[b.dataset.metric]; m.querySelector('.reading').innerHTML = reading(b.dataset.metric); }
    if ('late' in b.dataset) { press(b); m.querySelector('.rows').innerHTML = tripRows(!!b.dataset.late); }
    if (b.dataset.face) { press(b); m.querySelector('.faces').innerHTML = faces[b.dataset.face]; }
    if (b.dataset.stage) { press(b); m.querySelector('.stagebox').innerHTML = stage(b.dataset.stage); }
    if (b.dataset.answer) {
      press(b);
      const right = b.dataset.answer === 'Venus';
      m.querySelector('.told').textContent = right ? 'Correct. Its thick atmosphere traps the heat.' : 'Not quite. Think about which planet traps the most heat.';
      m.querySelector('.course .on, .course .was').className = right ? 'ok was' : 'on';
    }
    if (b.matches('.timer')) { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.textContent = on ? 'Pause' : 'Resume'; }
  });
  document.addEventListener('input', (e) => { if (e.target.matches('.find')) e.target.closest('.mock').querySelector('.docs').innerHTML = docRows(e.target.value); });
  setInterval(() => {
    for (const b of document.querySelectorAll('.timer[aria-pressed=true]')) {
      const c = b.closest('.mock').querySelector('.clock'), s = ++c.dataset.s, two = (n) => String(n).padStart(2, '0');
      c.textContent = `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
    }
  }, 1000);
}
