// Minimal, uses map/filter/indexOf
const listEl = document.getElementById('list');
const addBtn = document.getElementById('add');
const searchEl = document.getElementById('search');
const clubF = document.getElementById('clubFilter');
const countryF = document.getElementById('countryFilter');
const sortBtn = document.getElementById('sort');

let players = [
    {name:'Lionel Messi', club:'Inter Miami', country:'Argentina', goals:30, img:'https://picsum.photos/seed/messi/800/600'},
    {name:'Cristiano Ronaldo', club:'Al-Nassr', country:'Portugal', goals:22, img:'https://picsum.photos/seed/ronaldo/800/600'},
    {name:'Kylian Mbappé', club:'PSG', country:'France', goals:26, img:'https://picsum.photos/seed/mbappe/800/600'},
    {name:'Erling Haaland', club:'Man City', country:'Norway', goals:35, img:'https://picsum.photos/seed/haaland/800/600'},
    {name:'Mohamed Salah', club:'Liverpool', country:'Egypt', goals:24, img:'https://picsum.photos/seed/salah/800/600'}
];

// RENDER
function render(data){
    listEl.innerHTML = '';
    // ensure at least 5 visible by default (we already have 5 defaults)
    data.map(p => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
      <div class="top">
        <img class="img" src="${p.img || 'https://picsum.photos/600/400'}" alt="${escapeHtml(p.name)}" onerror="this.src='https://picsum.photos/600/400'">
      </div>
      <div class="info">
        <div style="display:flex;align-items:center">
          <div style="flex:1">
            <div class="nm">${escapeHtml(p.name)}</div>
            <div class="meta">${escapeHtml(p.club)} • ${escapeHtml(p.country)}</div>
          </div>
          <div class="goals">${p.goals}</div>
        </div>
      </div>
    `;
        listEl.appendChild(card);
    });
    updateFilters();
}

// simple escape
function escapeHtml(s){
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// UPDATE filter selects (using indexOf)
function updateFilters(){
    // clubs
    let clubs = [];
    for(let i=0;i<players.length;i++){
        if(players[i].club && clubs.indexOf(players[i].club) === -1){
            clubs.push(players[i].club);
        }
    }
    clubF.innerHTML = '<option value="">All clubs</option>';
    clubs.map(c => clubF.innerHTML += `<option value="${c}">${c}</option>`);

    // countries
    let countries = [];
    for(let i=0;i<players.length;i++){
        if(players[i].country && countries.indexOf(players[i].country) === -1){
            countries.push(players[i].country);
        }
    }
    countryF.innerHTML = '<option value="">All countries</option>';
    countries.map(c => countryF.innerHTML += `<option value="${c}">${c}</option>`);
}

// HANDLERS
addBtn.onclick = ()=>{
    const name = document.getElementById('name').value.trim();
    const club = document.getElementById('club').value.trim();
    const country = document.getElementById('country').value.trim();
    const goals = Number(document.getElementById('goals').value) || 0;
    const img = document.getElementById('img').value.trim();

    if(!name || !club || !country){
        return alert('Please fill name, club and country.');
    }
    players.push({name, club, country, goals, img: img || ('https://picsum.photos/seed/' + encodeURIComponent(name) + '/800/600')});
    // reset form
    document.getElementById('name').value='';
    document.getElementById('club').value='';
    document.getElementById('country').value='';
    document.getElementById('goals').value='';
    document.getElementById('img').value='';
    applyFilters(); // show updated
};

searchEl.oninput = applyFilters;
clubF.onchange = applyFilters;
countryF.onchange = applyFilters;

sortBtn.onclick = ()=>{
    // toggle sort: descending -> ascending -> none
    if(sortBtn.dataset.dir === 'desc'){
        players.sort((a,b)=> a.goals - b.goals);
        sortBtn.dataset.dir = 'asc';
        sortBtn.textContent = 'Sort goals ⤵';
    } else {
        players.sort((a,b)=> b.goals - a.goals);
        sortBtn.dataset.dir = 'desc';
        sortBtn.textContent = 'Sort goals ⤴';
    }
    applyFilters();
};

function applyFilters(){
    const q = (searchEl.value || '').toLowerCase();
    const cf = clubF.value;
    const cn = countryF.value;

    const filtered = players.filter(p => {
        const matchName = p.name.toLowerCase().indexOf(q) !== -1;
        const matchClub = cf ? (p.club === cf) : true;
        const matchCountry = cn ? (p.country === cn) : true;
        return matchName && matchClub && matchCountry;
    });
    render(filtered);
}

// initial
sortBtn.dataset.dir = 'desc';
render(players);
