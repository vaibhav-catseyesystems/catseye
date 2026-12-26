// Interactive examples that explain each practice. All names and figures are sample data.
const MOCKS = {};
{
  const icon = { ok: 'Allowed', hide: 'Details hidden', stop: 'Stopped' };

  // AI Governance: switching a rule changes the decisions beside it.
  const rules = [['ids', 'Hide ID numbers'], ['tools', 'Approved AI tools only'], ['budget', 'Stop at the monthly budget']];
  const requests = [
    ['Support reply', 'Customer service', () => 'ok'],
    ['Loan file summary', 'Finance', (on) => (on.ids ? 'hide' : 'ok')],
    ['Contract pasted into a public tool', 'Legal', (on) => (on.tools ? 'stop' : 'ok')],
    ['Code review', 'Engineering', () => 'ok'],
    ['Bulk image job, over budget', 'Marketing', (on) => (on.budget ? 'stop' : 'ok')],
  ];
  const decisions = (on) => requests.map(([what, team, rule]) => { const r = rule(on); return `<li><span><b>${what}</b>${team}</span><em class="${r}">${icon[r]}</em></li>`; }).join('');
  MOCKS.governance = () => `<div class="mock split m-gov"><div class="deep"><p><b>Your rules</b></p>${rules.map(([id, name]) => `<button role="switch" aria-checked="true" data-rule="${id}"><span>${name}</span><i></i></button>`).join('')}<p class="spend">AI spending this month<b>72% of budget</b><span class="meter"><i style="width:72%"></i></span></p></div>
    <div class="side"><p><b>Decisions today</b></p><ul class="rows" aria-live="polite">${decisions({ ids: 1, tools: 1, budget: 1 })}</ul><p class="dim">Turn a rule off to see what changes.</p></div></div>`;

  // Cybersecurity: the same record, seen by three different agents.
  const fields = [['Name', 'Meera K.'], ['Order', 'Delivered on 12 December'], ['Phone', '555 0142'], ['ID number', '4821 7730 1196']];
  const agents = {
    'Support agent': { see: [1, 1, 0, 0], say: 'Allowed. Phone and ID number are hidden.', kind: 'hide' },
    'Delivery agent': { see: [1, 1, 1, 0], say: 'Allowed. ID number is hidden.', kind: 'hide' },
    'Unapproved tool': { see: [0, 0, 0, 0], say: 'Stopped. This tool is not on the approved list.', kind: 'stop' },
  };
  const record = (name) => { const a = agents[name]; return `<p class="ask">${name} asks for a customer’s record</p><dl>${fields.map(([k, v], i) => `<div><dt>${k}</dt><dd>${a.see[i] ? v : '<span class="hid">Hidden</span>'}</dd></div>`).join('')}</dl><p class="verdict ${a.kind}">${a.say}</p><p class="dim">Decision logged at 10:42</p>`; };
  MOCKS.security = () => `<div class="mock m-sec"><div class="tabs" role="group" aria-label="Who is asking">${Object.keys(agents).map((a, i) => `<button data-agent="${a}" aria-pressed="${!i}">${a}</button>`).join('')}</div><div class="record" aria-live="polite">${record('Support agent')}</div></div>`;

  // Drones: each tab lights up one part of the system.
  const parts = {
    Sensors: 'Compatible sensing equipment, integrated for the mission.',
    'Driver software': 'Device-specific drivers and hardware abstraction layers for supported platforms.',
    Integration: 'Firmware, flight controllers, device SDKs and onboard computing working together.',
    Communication: 'Telemetry and mission data, shared with the team on the ground.',
  };
  const rotor = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.13}" fill="#fff" opacity=".55"/><path d="M${x} ${y}v20" stroke="#0d1a13" stroke-width="7"/><circle cx="${x}" cy="${y}" r="6" fill="#0d1a13"/>`;
  let skies = 0; // each copy needs its own gradient id
  MOCKS.drone = () => { const air = `air${++skies}`; return `<div class="mock m-drone" data-on="Sensors"><svg viewBox="0 0 900 470" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Drone with fixed wings and lift rotors flying over hills, linked to a team on the ground">
      <defs><linearGradient id="${air}" x2="0" y2="1"><stop offset="0" stop-color="#2f8f9f"/><stop offset="1" stop-color="#d3eff0"/></linearGradient></defs>
      <rect width="900" height="470" fill="url(#${air})"/><path d="M0 350Q150 262 310 330T620 300T900 336V470H0Z" fill="#7fb8a4"/><path d="M0 402Q210 330 430 390T900 372V470H0Z" fill="#3f8069"/><path d="M0 440Q300 390 560 432T900 424V470H0Z" fill="#1f5a48"/>
      <g class="fly"><path class="part" data-p="Sensors" d="M450 238L330 420H570Z" fill="#fff6b0" fill-opacity=".6"/>
        <path d="M560 158L628 118 648 122 612 172Z" fill="#cfd8d4"/>
        ${rotor(300, 128, 74)}${rotor(600, 128, 74)}
        <path d="M112 166Q450 128 788 166L790 176Q450 192 110 176Z" fill="#fff"/><path d="M112 170Q450 176 788 170L790 176Q450 192 110 176Z" fill="#b9c8c4"/>
        <path d="M288 146h24v48h-24ZM588 146h24v48h-24Z" fill="#33433c"/>
        ${rotor(268, 186, 88).replace('v20', 'v-16')}${rotor(632, 186, 88).replace('v20', 'v-16')}
        <path d="M394 176Q394 132 450 128T506 176Q506 222 450 226T394 176Z" fill="#f4f7f5"/><path d="M394 180Q450 200 506 180 504 222 450 226 396 222 394 180Z" fill="#c3cfcb"/><path d="M412 160Q450 138 488 160 470 172 450 172T412 160Z" fill="#0d3a42"/>
        <circle cx="450" cy="232" r="21" fill="#0d1a13"/><circle cx="450" cy="235" r="10" fill="#5fc3d2"/><circle cx="446" cy="231" r="3" fill="#fff"/>
        <g class="part" data-p="Driver software"><path d="M424 176h52v34h-52Z" fill="#cdf02a" stroke="#0d1a13" stroke-width="4"/><path d="M434 186h20M434 196h32" stroke="#0d1a13" stroke-width="4"/></g>
        <g class="part" data-p="Integration" fill="none" stroke="#cdf02a" stroke-width="7" stroke-linecap="round"><path d="M300 172H420M480 172H600M450 200V228"/><g fill="#cdf02a"><circle cx="300" cy="172" r="9"/><circle cx="600" cy="172" r="9"/><circle cx="450" cy="172" r="12"/><circle cx="450" cy="232" r="9"/></g></g></g>
      <g class="part" data-p="Communication" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M176 372Q220 260 390 206" stroke-dasharray="4 15"/><path d="M134 372A44 44 0 0 1 190 336M150 384A26 26 0 0 1 182 362"/></g>
      <path d="M150 400h76l12 34h-100Z" fill="#0d1a13"/><path d="M160 408h56l5 16h-66Z" fill="#cdf02a"/><path d="M132 434h112v9H132Z" fill="#fff"/></svg>
    <div class="under"><div class="tabs" role="group" aria-label="Part of the system">${Object.keys(parts).map((p, i) => `<button data-part="${p}" aria-pressed="${!i}">${p}</button>`).join('')}</div><p class="tell" aria-live="polite">${parts.Sensors}</p></div></div>`; };

  // Data privacy: follow personal data through its life. Wording comes from the DPDP services.
  const life = {
    Collection: ['Privacy notices and consent', 'Clear notices, with consent that can be given, withdrawn and audited.'],
    Processing: ['Privacy engineering', 'Encryption, masking, data minimisation and access controls.'],
    Sharing: ['Third-party risk', 'Checks on processors, cloud providers and vendors.'],
    Storage: ['Discovery and classification', 'Know where personal data sits, who owns it and why it is held.'],
    Archival: ['Retention', 'Schedules that say how long each kind of data is kept.'],
    Deletion: ['Erasure', 'Deletion workflows, with evidence that they ran.'],
  };
  const at = (i) => { const a = (i / 6) * Math.PI * 2 - Math.PI / 2; return [210 + Math.cos(a) * 140, 200 + Math.sin(a) * 140]; };
  const said = (s) => `<p class="dim">${s}</p><p class="ask">${life[s][0]}</p><p class="tell">${life[s][1]}</p>`;
  MOCKS.privacy = () => `<div class="mock split m-life"><div class="deep"><svg viewBox="0 0 420 400" role="img" aria-label="The life of personal data, from collection to deletion"><circle cx="210" cy="200" r="140" fill="none" stroke="#ffffff50" stroke-width="3"/><circle r="8" fill="#cdf02a"><animateMotion dur="9s" repeatCount="indefinite" path="M210 60A140 140 0 1 1 209.9 60"/></circle>
      ${Object.keys(life).map((s, i) => { const [x, y] = at(i); return `<g data-dot="${s}" class="${i ? '' : 'on'}"><circle cx="${x}" cy="${y}" r="19"/></g>`; }).join('')}<text x="210" y="195">Personal</text><text x="210" y="224">data</text></svg></div>
    <div class="side"><div class="tabs" role="group" aria-label="Stage">${Object.keys(life).map((s, i) => `<button data-life="${s}" aria-pressed="${!i}">${s}</button>`).join('')}</div><div class="said" aria-live="polite">${said('Collection')}</div></div></div>`;

  const press = (b) => { for (const x of b.parentNode.children) x.setAttribute('aria-pressed', x === b); };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.mock button');
    if (!b) return;
    const m = b.closest('.mock'), d = b.dataset;
    if (d.rule) {
      b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true');
      const on = Object.fromEntries([...m.querySelectorAll('[data-rule]')].map((r) => [r.dataset.rule, r.getAttribute('aria-checked') === 'true']));
      m.querySelector('.rows').innerHTML = decisions(on);
    }
    if (d.agent) { press(b); m.querySelector('.record').innerHTML = record(d.agent); }
    if (d.part) { press(b); m.dataset.on = d.part; m.querySelector('.tell').textContent = parts[d.part]; }
    if (d.life) { press(b); m.querySelector('.said').innerHTML = said(d.life); for (const g of m.querySelectorAll('[data-dot]')) g.classList.toggle('on', g.dataset.dot === d.life); }
  });
}
