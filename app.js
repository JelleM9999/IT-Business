/* ============================================================
   IT & Business — Interactieve Studiegids
   Alle hoofdstukken met samenvatting + oefenvragen
   ============================================================ */

const CHAPTERS = [

  /* ── HOOFDSTUK 2: THE ORGANISATION ────────────────────── */
  {
    id: 'organisation', num: '02',
    title: 'The Organisation', icon: '🏢',
    color: '#1b6ea8', colorLight: '#e8f2fb',
    desc: 'Stakeholders, marktposities, organisatiemodellen en afdelingen.',
    summary: `
      <section class="sum-section">
        <h2>2.1 Stakeholders &amp; Shareholders</h2>
        <div class="concept-grid">
          <div class="concept-card">
            <h3>Stakeholder</h3>
            <p>Persoon of groep met een <strong>belang of interesse</strong> in de organisatie. Contact met business processen — direct of indirect.</p>
            <ul>
              <li><strong>Intern:</strong> werknemers, managers, eigenaar</li>
              <li><strong>Extern:</strong> leveranciers, klanten, overheid, schuldeisers, aandeelhouders</li>
            </ul>
          </div>
          <div class="concept-card">
            <h3>Shareholder</h3>
            <p>Investeert geld in het bedrijf en <strong>bezit een stukje</strong> van het bedrijf.</p>
            <div class="rule-box">
              Een stakeholder <em>kan</em> een shareholder zijn.<br>
              Een shareholder is <em>altijd</em> een stakeholder.
            </div>
          </div>
        </div>
      </section>

      <section class="sum-section">
        <h2>2.2 Categorisatie van organisaties</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Categorie</th><th>Uitleg</th><th>Voorbeelden</th></tr></thead>
            <tbody>
              <tr><td><strong>Core business</strong></td><td>Hoofdactiviteit — reden van bestaan. Levert toegevoegde waarde.</td><td>Handel, productie, diensten</td></tr>
              <tr><td><strong>Economische activiteit</strong></td><td>Sector van de onderneming</td><td>Retail, telecom, transport (NACE/SIC)</td></tr>
              <tr><td><strong>Boekhoudkundige activiteit</strong></td><td>Grootte op basis van werknemers &amp; jaaromzet</td><td>KMO / grote onderneming</td></tr>
              <tr><td><strong>Rechtsvorm</strong></td><td>Juridische structuur</td><td>VZW, BV, NV, CV, VOF, Eenmanszaak</td></tr>
            </tbody>
          </table>
        </div>
        <div class="info-box">
          <strong>Rechtsvorm kiezen?</strong> Hangt af van: aantal eigenaars, financiële inbreng, aansprakelijkheid, core business en boekhoudverplichtingen.
        </div>

        <h3>Marktposities</h3>
        <div class="tag-list">
          <span class="tag"><strong>Competitie</strong> — veel aanbieders, veel afnemers</span>
          <span class="tag"><strong>Monopolie</strong> — 1 aanbieder, meerdere klanten</span>
          <span class="tag"><strong>Monopsonie</strong> — veel aanbieders, 1 afnemer</span>
          <span class="tag"><strong>Oligopolie</strong> — paar aanbieders, veel afnemers</span>
          <span class="tag"><strong>Monopolistische competitie</strong> — veel aanbieders, loyale kopers</span>
        </div>

        <h3>Doelgroepen</h3>
        <div class="tag-list">
          <span class="tag dark">B2B — Business to Business</span>
          <span class="tag dark">B2C — Business to Consumer</span>
          <span class="tag dark">B2B2C — Business → Business → Consumer</span>
        </div>
      </section>

      <section class="sum-section">
        <h2>2.3 Achter de schermen</h2>
        <div class="concept-grid">
          <div class="concept-card">
            <h3>Business Objectives</h3>
            <ul>
              <li>Waarde creëren op termijn (monetair én niet-monetair)</li>
              <li>Winst is een <em>middel</em> om waarde te creëren</li>
              <li>Bijkomend: sociaal relevant, duurzaam, inclusief</li>
            </ul>
          </div>
          <div class="concept-card">
            <h3>4 Competenties voor succes</h3>
            <ol>
              <li>Future proof visie</li>
              <li>Strategische mindset</li>
              <li>Efficiënte operations</li>
              <li>Financiële competentie</li>
            </ol>
          </div>
        </div>
        <div class="rule-box">
          <strong>Strategie (long term — hoe)</strong> ≠ <strong>Operations (dagelijkse activiteiten — wat)</strong>
        </div>
        <p>Blauwdruk van een organisatie: operationele afdeling · commerciële afdeling · ondersteunende afdeling · management.</p>
      </section>

      <section class="sum-section">
        <h2>2.4 Afdelingen &amp; Organisatiemodellen</h2>
        <div class="model-grid">
          <div class="model-card">
            <div class="model-icon">⚙️</div>
            <h4>Functionele organisatie</h4>
            <p>Gegroepeerd per functie (inkoop, verkoop, productie)</p>
          </div>
          <div class="model-card">
            <div class="model-icon">📦</div>
            <h4>Divisie-organisatie</h4>
            <p>Per product of onderdeel georganiseerd</p>
          </div>
          <div class="model-card">
            <div class="model-icon">🔲</div>
            <h4>Business unit organisatie</h4>
            <p>Zelfstandig stuk, kan eruit gehaald worden</p>
          </div>
          <div class="model-card highlight">
            <div class="model-icon">🔀</div>
            <h4>Matrix-/projectorganisatie</h4>
            <p>Projectteams met mensen uit verschillende afdelingen</p>
          </div>
        </div>
        <div class="pro-con">
          <div class="pro">
            <h4>✅ Voordelen matrix</h4>
            <ul>
              <li>Snellere innovatie</li>
              <li>Betere communicatie (silo's doorbroken)</li>
              <li>Efficiënter gebruik van talent</li>
              <li>Klant- en projectgericht werken</li>
            </ul>
          </div>
          <div class="con">
            <h4>❌ Nadelen matrix</h4>
            <ul>
              <li>Twee bazen → conflicterende prioriteiten</li>
              <li>Moeilijke besluitvorming</li>
              <li>Hogere coördinatiekosten</li>
              <li>Rolverwarring bij medewerkers</li>
            </ul>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Term</th><th>Betekenis</th></tr></thead>
            <tbody>
              <tr><td><strong>Rol</strong></td><td>Positie in de organisatie</td></tr>
              <tr><td><strong>Functie</strong></td><td>Wat je doet — staat in vacatures</td></tr>
              <tr><td><strong>Jobtitel</strong></td><td>Label, meer met imago te maken</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    `,
    questions: [
      { q: 'Een stakeholder is…',
        opts: ['Alleen een investeerder met aandelen', 'Een persoon of groep met belang of interesse in de organisatie', 'Uitsluitend interne medewerkers', 'Enkel externe klanten'],
        correct: 1, explanation: 'Een stakeholder is iedereen die direct of indirect contact heeft met de business processen en werknemers — intern (medewerkers, managers, eigenaar) én extern (leveranciers, klanten, overheid, …).' },
      { q: 'Wat is de correcte relatie tussen shareholder en stakeholder?',
        opts: ['Ze zijn altijd dezelfde persoon', 'Een stakeholder is altijd een shareholder', 'Een shareholder is altijd een stakeholder', 'Ze hebben geen verband met elkaar'],
        correct: 2, explanation: 'Een shareholder bezit aandelen en heeft dus per definitie belang bij de organisatie — hij is dus altijd een stakeholder. Een stakeholder hoeft echter geen aandelen te hebben.' },
      { q: 'Welke marktpositie beschrijft "1 aanbieder, meerdere klanten"?',
        opts: ['Oligopolie', 'Monopsonie', 'Monopolie', 'Perfecte competitie'],
        correct: 2, explanation: 'Een monopolie = één aanbieder die de markt domineert. Klanten hebben geen alternatieven.' },
      { q: 'Welke rechtsvorm kies je voor een non-profit organisatie?',
        opts: ['BV', 'NV', 'VZW', 'VOF'],
        correct: 2, explanation: 'Een VZW (Vereniging Zonder Winstoogmerk) is de Belgische rechtsvorm voor social profit / non-profit.' },
      { q: 'Welke zijn de 4 competenties voor een succesvolle business?',
        opts: ['Marketing, Sales, IT, HR', 'Future proof visie, strategische mindset, efficiënte operations, financiële competentie', 'Innovatie, samenwerking, duurzaamheid, compliance', 'Strategie, technologie, cultuur, processen'],
        correct: 1, explanation: 'De 4 sleutelcompetenties: future proof visie, strategische mindset, efficiënte operations en financiële competentie.' },
      { q: 'Wat is een NADEEL van een matrixorganisatie?',
        opts: ['Snellere innovatie', 'Betere samenwerking tussen afdelingen', 'Conflicterende prioriteiten door twee bazen', 'Efficiënter gebruik van talent'],
        correct: 2, explanation: 'Medewerkers hebben in een matrixorganisatie zowel een functionele manager als een projectmanager. Dit leidt tot conflicten over prioriteiten en rolverwarring.' },
      { q: 'Wat onderscheidt "functie" van "jobtitel"?',
        opts: ['Ze zijn synoniem', 'Functie = label voor imago; jobtitel = wat je doet', 'Functie = wat je doet (staat in vacatures); jobtitel = label voor imago', 'Functie = je afdeling; jobtitel = je contract'],
        correct: 2, explanation: 'Functie beschrijft je werkinhoud en staat in vacatures. Jobtitel is meer een marketinglabel gekoppeld aan imago.' }
    ]
  },

  /* ── HOOFDSTUK 3: ICT IN THE ORGANISATION ─────────────── */
  {
    id: 'ict', num: '03',
    title: 'ICT in the Organisation', icon: '💻',
    color: '#6d28a0', colorLight: '#f0e8fa',
    desc: 'Rol van IT, IT-organisatie, governance, sourcing.',
    summary: `
      <section class="sum-section">
        <h2>3.1 Rol van IT in de organisatie</h2>
        <div class="model-grid">
          <div class="model-card">
            <div class="model-icon">🛠️</div>
            <h4>IT als product</h4>
            <p>IT ís het product dat verkocht wordt</p>
          </div>
          <div class="model-card">
            <div class="model-icon">🔧</div>
            <h4>IT als ondersteuning</h4>
            <p>Software om makkelijker te werken. Niet kritisch voor de business.</p>
          </div>
          <div class="model-card">
            <div class="model-icon">🛒</div>
            <h4>IT als verkoopkanaal</h4>
            <p>IT faciliteert de verkoop (webshop, app, …)</p>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Model</th><th>Metafoor</th><th>Kenmerken</th></tr></thead>
            <tbody>
              <tr><td><strong>Model 1</strong></td><td>IT = handen van het bedrijf</td><td>Voert uit wat business wil · kan geoutsourcet worden · IT-directeur heeft enkel adviserende rol</td></tr>
              <tr><td><strong>Model 2</strong></td><td>IT = hart van het bedrijf</td><td>IT is core business · grote impact op policy · IT-directeur heeft veel beslissingsrecht</td></tr>
              <tr><td><strong>Model 3</strong></td><td>IT = gezicht van het bedrijf</td><td>IT is niet de core business, maar onmisbaar · IT-directeur heeft sterke positie</td></tr>
            </tbody>
          </table>
        </div>
        <div class="rule-box">
          <strong>Digital Transformation:</strong> IT zit overal, all-in-one en geïntegreerd. Business doen, gedreven door IT-mogelijkheden.
        </div>
      </section>

      <section class="sum-section">
        <h2>3.2 De IT-organisatie</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Onderdeel</th><th>Leider</th><th>Taak</th></tr></thead>
            <tbody>
              <tr><td><strong>Infrastructuur &amp; Operations</strong></td><td>CTO</td><td>Alles laten werken zoals afgesproken (via SLA) · service desk · data centers</td></tr>
              <tr><td><strong>Development</strong></td><td>—</td><td>Kopen, bouwen en onderhouden van software</td></tr>
              <tr><td><strong>CISO</strong></td><td>Chief Information Security Officer</td><td>Interne IT-security + verdediging tegen externe cyberaanvallen</td></tr>
              <tr><td><strong>Data management</strong></td><td>CDO</td><td>Data georganiseerd en gedefinieerd houden</td></tr>
              <tr><td><strong>IT Staff</strong></td><td>CIO</td><td>Budget &amp; finance · HR · standaarden &amp; methodologie · PMO</td></tr>
              <tr><td><strong>Digital Transformation Office</strong></td><td>—</td><td>Staat buiten IT — gaat over transformatie van de business</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sum-section">
        <h2>3.3 Governance &amp; Quality</h2>
        <p><strong>Governance</strong> = hoe beslissen wat te doen en wat niet te doen. De balans vinden tussen de macht van geld en de macht van kennis.</p>
        <div class="concept-grid">
          <div class="concept-card">
            <h3>Proceskwaliteit</h3>
            <p>Je richt iets in zodat het resultaat goed is. <strong>Het juiste proces wordt gevolgd.</strong></p>
          </div>
          <div class="concept-card">
            <h3>Productkwaliteit</h3>
            <p>Het product doet wat het moet doen. Wordt geverifieerd via <strong>testing</strong>.</p>
          </div>
        </div>
      </section>

      <section class="sum-section">
        <h2>3.4 Sourcing</h2>
        <p>Waar wordt alles vandaan gehaald? (hardware, software, mensen, …)</p>
        <div class="info-box">Sourcing-beslissingen bepalen of bepaalde taken intern uitgevoerd worden of uitbesteed (outsourced).</div>
      </section>
    `,
    questions: [
      { q: '"IT als handen van het bedrijf" betekent…',
        opts: ['IT is de core business en heeft veel beslissingsrecht', 'IT voert uit wat de business wil en kan worden uitbesteed', 'IT is het gezicht van de organisatie', 'IT stuurt de digitale transformatie aan'],
        correct: 1, explanation: 'In Model 1 voert IT uit wat de business vraagt. De IT-directeur heeft alleen een adviserende en uitvoerende rol, en de afdeling kan worden geoutsourcet.' },
      { q: 'In welk IT-model is IT de core business van het bedrijf?',
        opts: ['Model 1 — handen', 'Model 3 — gezicht', 'Model 2 — hart', 'Digital Transformation Model'],
        correct: 2, explanation: 'In Model 2 is IT de kern van de bedrijfsactiviteiten. Het heeft grote impact op de bedrijfsstrategie en de IT-directeur heeft veel beslissingsrecht.' },
      { q: 'Wie staat aan het hoofd van Infrastructure & Operations?',
        opts: ['CDO', 'CIO', 'CISO', 'CTO'],
        correct: 3, explanation: 'De CTO (Chief Technology Officer) leidt Infrastructure & Operations en is verantwoordelijk voor alle werkende IT-omgevingen (via een SLA).' },
      { q: 'Wat is de verantwoordelijkheid van de CDO?',
        opts: ['Cyber security en verdediging', 'Software kopen en bouwen', 'Data georganiseerd en gedefinieerd houden', 'Budget en HR voor de IT-afdeling'],
        correct: 2, explanation: 'De CDO (Chief Data Officer) zorgt ervoor dat alle data in de organisatie correct georganiseerd en gedefinieerd is.' },
      { q: 'Governance gaat over…',
        opts: ['Hardware aankopen', 'Hoe beslissen wat te doen en wat niet te doen', 'Het schrijven van code', 'De dagelijkse IT-operaties'],
        correct: 1, explanation: 'Governance = de spelregels voor besluitvorming. Het balanceert de macht van geld (budget) en de macht van kennis (expertise).' },
      { q: 'Wat controleert productkwaliteit?',
        opts: ['Of het juiste proces wordt gevolgd', 'Of medewerkers tevreden zijn', 'Of het product doet wat het moet doen — via testing', 'Of het project op tijd is'],
        correct: 2, explanation: 'Productkwaliteit focust op het eindresultaat: doet het product wat het moet doen? Dit wordt geverifieerd via testing.' },
      { q: 'De CISO is verantwoordelijk voor…',
        opts: ['Data management', 'Interne IT-security en cyber security', 'Het aankopen van hardware', 'Het managen van het IT-budget'],
        correct: 1, explanation: 'De CISO (Chief Information Security Officer) zorgt voor interne IT-beveiliging én de verdediging tegen aanvallen van buitenaf.' }
    ]
  },

  /* ── HOOFDSTUK 4: PROJECT MANAGEMENT ───────────────────── */
  {
    id: 'project', num: '04',
    title: 'Project Management', icon: '📋',
    color: '#b85c1a', colorLight: '#fdf0e6',
    desc: 'Waterfall, Agile, Scrum, Kanban, planning & scope.',
    summary: `
      <section class="sum-section">
        <h2>4.1 Wat is een project?</h2>
        <p>Een project = de som van alle activiteiten om een <strong>product of service</strong> te ontwikkelen en af te leveren. Mensen uit verschillende expertises werken tijdelijk samen met een beperkt budget voor een vooraf gedefinieerd doel.</p>
        <div class="concept-grid">
          <div class="concept-card">
            <h3>SMART</h3>
            <ul>
              <li><strong>S</strong>pecific</li>
              <li><strong>M</strong>easurable</li>
              <li><strong>A</strong>ction-oriented</li>
              <li><strong>R</strong>ealistic</li>
              <li><strong>T</strong>ime-bound</li>
            </ul>
          </div>
          <div class="concept-card">
            <h3>SDLC</h3>
            <ol>
              <li>Requirements</li>
              <li>Design</li>
              <li>Development</li>
              <li>Testing</li>
              <li>Deployment</li>
              <li>Maintenance</li>
            </ol>
          </div>
        </div>
        <div class="rule-box">
          <strong>Granulariteit:</strong> Hoe hoger de granulariteit → hoe kleinere, meer gedetailleerde onderdelen. Voordelen: betere planning, minder risico, betere opvolging, meer flexibiliteit.
        </div>
      </section>

      <section class="sum-section">
        <h2>De IJzeren Driehoek (Iron Triangle)</h2>
        <p>Scope · Time · Resources — je kan maar 1 van de 3 tegelijk optimaliseren. Wijzigingen aan één hoek hebben impact op de rest.</p>
        <div class="compare-row">
          <div class="compare-col">
            <h4>🌊 Waterfall</h4>
            <p><strong>Scope is vast.</strong> Tijd en resources kunnen variëren.</p>
          </div>
          <div class="compare-col">
            <h4>⚡ Agile</h4>
            <p><strong>Team staat vast.</strong> Scope is de variabele.</p>
          </div>
        </div>
      </section>

      <section class="sum-section">
        <h2>4.2 Waterfall</h2>
        <div class="concept-grid">
          <div class="concept-card">
            <h3>Project Canvas</h3>
            <p>Onepager met: scope · users · benefits · stakeholders · risico's · team · resources · acties · planning.</p>
          </div>
          <div class="concept-card">
            <h3>MoSCoW</h3>
            <ul>
              <li><strong>M</strong>ust have</li>
              <li><strong>S</strong>hould have</li>
              <li><strong>C</strong>ould have</li>
              <li><strong>W</strong>ill not have</li>
            </ul>
          </div>
        </div>
        <div class="info-box">
          <strong>Project Management Plan</strong> bevat: background · scope · business case &amp; goals · deliverables &amp; planning · communication plan · risk register · quality assurance plan · change management plan · configuration management plan.
        </div>
      </section>

      <section class="sum-section">
        <h2>4.3 Planning</h2>
        <p>Eerste stap = een <strong>WBS</strong> (Work Breakdown Structure) maken.</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Niveau</th><th>Naam</th><th>Details</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>Project objectives</td><td>Het overkoepelende doel</td></tr>
              <tr><td>2</td><td>Work items</td><td>Hoofdonderdelen</td></tr>
              <tr><td>3</td><td>Work packages</td><td>Groepen van activiteiten</td></tr>
              <tr><td>4</td><td>Activiteiten</td><td>Werkwoord + testbaar!</td></tr>
            </tbody>
          </table>
        </div>
        <div class="concept-grid">
          <div class="concept-card">
            <h3>Gantt Chart</h3>
            <p>Per activiteit: tijdsinschatting + dependencies.</p>
          </div>
          <div class="concept-card">
            <h3>PERT</h3>
            <p>Project Evaluation &amp; Review Technique. Focus op <strong>interdependencies</strong> en het kritieke pad.</p>
          </div>
        </div>
        <div class="rule-box">
          <strong>Werktijd</strong> = hoeveel tijd je nodig hebt om iets te doen.<br>
          <strong>Doorlooptijd</strong> = totale tijdsduur van start tot einde.
        </div>
      </section>

      <section class="sum-section">
        <h2>4.4 Agile</h2>
        <div class="concept-grid">
          <div class="concept-card">
            <h3>Kanban principes</h3>
            <ol>
              <li>Visualiseer het werk</li>
              <li>Limiteer de work in progress</li>
              <li>Focus op de flow</li>
              <li>Continuous improvement (Kaizen)</li>
            </ol>
          </div>
          <div class="concept-card">
            <h3>VUCA</h3>
            <ul>
              <li><strong>V</strong>olatility</li>
              <li><strong>U</strong>ncertainty</li>
              <li><strong>C</strong>omplexity</li>
              <li><strong>A</strong>mbiguity</li>
            </ul>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Agile Manifesto — 4 Waarden</th><th>Principe</th></tr></thead>
            <tbody>
              <tr><td><strong>Individuals &amp; interactions</strong></td><td>boven processes &amp; tools</td></tr>
              <tr><td><strong>Working software</strong></td><td>boven comprehensive documentation</td></tr>
              <tr><td><strong>Customer collaboration</strong></td><td>boven contract negotiation</td></tr>
              <tr><td><strong>Responding to change</strong></td><td>boven following a plan</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Scrum</h3>
        <div class="concept-grid">
          <div class="concept-card">
            <h3>5 Scrum Events</h3>
            <ol><li>Sprint</li><li>Sprint Planning</li><li>Daily Scrum</li><li>Sprint Review / Demo</li><li>Sprint Retrospective</li></ol>
          </div>
          <div class="concept-card">
            <h3>3 Artifacts</h3>
            <ul><li>Product Backlog</li><li>Sprint Backlog</li><li>Increment</li></ul>
          </div>
          <div class="concept-card">
            <h3>3 Roles</h3>
            <ul><li>Development team</li><li>Scrum Master</li><li>Product Owner (max. waarde van product)</li></ul>
          </div>
          <div class="concept-card">
            <h3>3 Pilaren (empirisme)</h3>
            <ul><li>Transparantie</li><li>Inspectie</li><li>Aanpassing</li></ul>
          </div>
        </div>
        <div class="info-box">
          <strong>Scrumban</strong> = combinatie van Scrum + Kanban. Kanban wordt vooral gebruikt in maintenance.
        </div>
      </section>
    `,
    questions: [
      { q: 'SMART: waarvoor staat de "A"?',
        opts: ['Agile', 'Achievable', 'Action-oriented', 'Available'],
        correct: 2, explanation: 'SMART staat voor Specific, Measurable, Action-oriented, Realistic, Time-bound.' },
      { q: 'Wat is de juiste volgorde van de SDLC?',
        opts: ['Design → Requirements → Development → Testing → Deployment → Maintenance', 'Requirements → Design → Development → Testing → Deployment → Maintenance', 'Requirements → Development → Design → Testing → Deployment → Maintenance', 'Testing → Design → Requirements → Development → Deployment → Maintenance'],
        correct: 1, explanation: 'De Software Delivery Life Cycle loopt van Requirements via Design, Development en Testing naar Deployment en daarna Maintenance.' },
      { q: 'In Waterfall is __ vast; in Agile is het de variabele.',
        opts: ['Time', 'Resources', 'Scope', 'Quality'],
        correct: 2, explanation: 'Waterfall start met een vaste scope. Agile houdt het team vast maar laat de scope variëren op basis van prioriteiten en feedback.' },
      { q: 'MoSCoW: wat betekent de "W"?',
        opts: ['Would have', 'Want to have', 'Will not have', 'Wished for'],
        correct: 2, explanation: '"W" staat voor "Will not have" — vereisten die expliciet buiten scope worden gehouden.' },
      { q: 'Wat is het laagste niveau in een WBS?',
        opts: ['Work items', 'Work packages', 'Activiteiten (werkwoord, testbaar)', 'Project objectives'],
        correct: 2, explanation: 'De 4 niveaus zijn: Project objectives → Work items → Work packages → Activiteiten. Activiteiten moeten als een werkwoord geformuleerd zijn en testbaar zijn.' },
      { q: 'Wat is het verschil tussen Gantt en PERT?',
        opts: ['Gantt = interdependencies; PERT = tijdsinschatting per activiteit', 'Ze zijn identiek', 'Gantt = tijdsinschatting + dependencies per activiteit; PERT = focus op interdependencies en kritiek pad', 'PERT is alleen voor Agile; Gantt voor Waterfall'],
        correct: 2, explanation: 'Gantt toont de tijdsplanning per activiteit + dependencies. PERT (critical path analysis) focust specifiek op de relaties tussen taken en het kritieke pad.' },
      { q: 'Welke Kanban-principe staat op nummer 2?',
        opts: ['Visualiseer het werk', 'Limiteer de work in progress', 'Focus op de flow', 'Continuous improvement'],
        correct: 1, explanation: 'De 4 Kanban-principes: 1) Visualiseer, 2) Limiteer WIP, 3) Flow, 4) Kaizen.' },
      { q: 'Wat is de verantwoordelijkheid van de Product Owner in Scrum?',
        opts: ['De dagelijkse stand-up leiden', 'Technische beslissingen nemen', 'De waarde van het product maximaliseren', 'De sprint plannen'],
        correct: 2, explanation: 'De Product Owner is verantwoordelijk voor het maximaliseren van de waarde van het product door de product backlog te beheren en prioriteren.' },
      { q: 'Wat staat VUCA "V" voor?',
        opts: ['Value', 'Verification', 'Volatility', 'Version'],
        correct: 2, explanation: 'VUCA staat voor Volatility, Uncertainty, Complexity, Ambiguity — een framework om turbulente omgevingen te beschrijven.' },
      { q: 'Kanban wordt voornamelijk gebruikt voor…',
        opts: ['Nieuwe projecten (greenfield)', 'Maintenance en doorlopende werkstromen', 'Eenmalige grote releases', 'Alleen hardware-projecten'],
        correct: 1, explanation: 'Kanban past het best bij maintenance en doorlopende werkstromen. Scrum wordt meer ingezet voor nieuwe projecten.' }
    ]
  },

  /* ── HOOFDSTUK 5: BUSINESS ANALYSIS ────────────────────── */
  {
    id: 'analysis', num: '05',
    title: 'Business Analysis', icon: '🔍',
    color: '#1a7a5a', colorLight: '#e6f5ef',
    desc: 'SWOT, Root Cause Analysis, User Stories, INVEST.',
    summary: `
      <section class="sum-section">
        <h2>5.1 SWOT Analyse</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Letter</th><th>Naam</th><th>Factor</th><th>Richting</th></tr></thead>
            <tbody>
              <tr><td><strong>S</strong></td><td>Strengths</td><td>Intern</td><td>Positief</td></tr>
              <tr><td><strong>W</strong></td><td>Weaknesses</td><td>Intern</td><td>Negatief</td></tr>
              <tr><td><strong>O</strong></td><td>Opportunities</td><td>Extern</td><td>Positief</td></tr>
              <tr><td><strong>T</strong></td><td>Threats</td><td>Extern</td><td>Negatief</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sum-section">
        <h2>5.1 Root Cause Analysis (RCA)</h2>
        <div class="compare-row">
          <div class="compare-col">
            <h4>🐟 Fishbone (Ishikawa)</h4>
            <p>Categorieën — de <strong>5 M's</strong> (productie):</p>
            <div class="tag-list">
              <span class="tag">Mens</span><span class="tag">Machine</span>
              <span class="tag">Materiaal</span><span class="tag">Methode</span><span class="tag">Meting</span>
            </div>
            <p>In de <strong>dienstensector</strong> de <strong>4 S's</strong>:</p>
            <div class="tag-list">
              <span class="tag">Surroundings</span><span class="tag">Suppliers</span>
              <span class="tag">Systems</span><span class="tag">Skills</span>
            </div>
            <p><strong>4 stappen:</strong> 1) Vermeld het probleem · 2) Definieer categorieën · 3) Brainstorm per categorie (gebruik de 5 Why's) · 4) Analyseer het resultaat.</p>
            <div class="pro-con" style="margin-top:.5rem">
              <div class="pro"><h4>✅ Voordelen</h4><ul><li>Makkelijk te begrijpen</li><li>Toepasbaar op veel problemen</li></ul></div>
              <div class="con"><h4>❌ Nadelen</h4><ul><li>Helpt niet met prioriteren</li><li>Onhandig voor complexe problemen</li></ul></div>
            </div>
          </div>
          <div class="compare-col">
            <h4>📊 Pareto (80/20)</h4>
            <div class="rule-box">20% van de oorzaken veroorzaakt 80% van de effecten.</div>
            <p><strong>Wanneer gebruiken:</strong> meerdere opties, beperkte middelen.</p>
            <p><strong>5 stappen:</strong> 1) Identificeer problemen · 2) Vind root cause · 3) Geef score · 4) Sorteer · 5) Neem actie.</p>
            <div class="pro-con" style="margin-top:.5rem">
              <div class="pro"><h4>✅ Voordelen</h4><ul><li>Helpt prioriteren</li><li>Maximale opbrengst</li></ul></div>
              <div class="con"><h4>❌ Nadelen</h4><ul><li>Geen guidance hoe root cause te vinden</li><li>80/20 is een principe, geen wet</li></ul></div>
            </div>
          </div>
        </div>
        <div class="tip-box">
          <strong>Tip:</strong> Start met Fishbone om alle oorzaken te identificeren, dan Pareto om te prioriteren.
        </div>
      </section>

      <section class="sum-section">
        <h2>5.2 User Stories</h2>
        <div class="rule-box">
          <strong>Format:</strong> "As a [wie], I want [wat], so that [waarom]."
        </div>
        <div class="concept-grid">
          <div class="concept-card">
            <h3>3 C's</h3>
            <ul>
              <li><strong>Card</strong> — klein genoeg om op een kaart te passen</li>
              <li><strong>Conversation</strong> — leidt tot een gesprek</li>
              <li><strong>Confirmation</strong> — wanneer is het klaar?</li>
            </ul>
          </div>
          <div class="concept-card">
            <h3>Acceptance Criteria</h3>
            <p>Set van voorwaarden die het product moet halen.</p>
            <p>Structuur: <strong>Given – When – Then</strong></p>
            <ul>
              <li>Algemene verstaanbaarheid</li>
              <li>Testing-validatie en scenario's</li>
            </ul>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Letter</th><th>INVEST criterium</th><th>Uitleg</th></tr></thead>
            <tbody>
              <tr><td><strong>I</strong></td><td>Independent</td><td>Vermijd afhankelijkheden</td></tr>
              <tr><td><strong>N</strong></td><td>Negotiable</td><td>Geen contracten, maar conversatie-starters</td></tr>
              <tr><td><strong>V</strong></td><td>Valuable</td><td>Business value (waarom) moet duidelijk zijn</td></tr>
              <tr><td><strong>E</strong></td><td>Estimable</td><td>Duidelijk genoeg voor een inschatting</td></tr>
              <tr><td><strong>S</strong></td><td>Small</td><td>Opleverbaar binnen 1 sprint</td></tr>
              <tr><td><strong>T</strong></td><td>Testable</td><td>Moet testbaar zijn</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    `,
    questions: [
      { q: 'Welke factoren zijn INTERN in een SWOT-analyse?',
        opts: ['Opportunities en Threats', 'Strengths en Opportunities', 'Strengths en Weaknesses', 'Weaknesses en Threats'],
        correct: 2, explanation: 'Strengths en Weaknesses zijn interne factoren (je eigen organisatie). Opportunities en Threats zijn extern.' },
      { q: 'De 5 M\'s van de Fishbone zijn:',
        opts: ['Management, Marketing, Money, Market, Manufacturing', 'Mens, Machine, Materiaal, Methode, Meting', 'Model, Middelen, Methode, Meting, Management', 'Mission, Money, Material, Method, Monitoring'],
        correct: 1, explanation: 'De 5 M\'s (voor productie): Mens, Machine, Materiaal, Methode, Meting. In de dienstensector worden de 4 S\'s gebruikt: Surroundings, Suppliers, Systems, Skills.' },
      { q: 'In de dienstensector gebruikt de Fishbone de 4 S\'s. Welke zijn dit?',
        opts: ['Speed, Safety, Service, Satisfaction', 'Surroundings, Suppliers, Systems, Skills', 'Strategy, Structure, Style, Staff', 'Sales, Support, Software, Service'],
        correct: 1, explanation: 'Voor de dienstensector vervangt men de 5 M\'s door de 4 S\'s: Surroundings, Suppliers, Systems, Skills.' },
      { q: 'Pareto\'s 80/20 principe zegt:',
        opts: ['80% van de tijd gaat naar 20% van de taken', '20% van de oorzaken veroorzaakt 80% van de effecten', 'Je moet 80% van de problemen oplossen vóór de release', '80% van de klanten leveren 20% van de omzet op'],
        correct: 1, explanation: 'Pareto (80/20): 20% van de oorzaken zijn verantwoordelijk voor 80% van de effecten/problemen. Dit helpt om prioriteiten te stellen.' },
      { q: 'Het formaat van een user story is:',
        opts: ['If [conditie], then [actie], else [alternatief]', 'When [trigger], I expect [resultaat]', 'As a [wie], I want [wat], so that [waarom]', 'For [gebruiker], do [taak], because [reden]'],
        correct: 2, explanation: 'De klassieke user story structuur: perspectief (who) + beschrijving van de nood (what) + reden/context (why).' },
      { q: 'De 3 C\'s van een goede user story zijn:',
        opts: ['Code, Commit, Close', 'Card, Conversation, Confirmation', 'Create, Check, Complete', 'Context, Criteria, Conclusion'],
        correct: 1, explanation: 'Card (past op een kaart), Conversation (leidt tot overleg), Confirmation (wanneer is het klaar?).' },
      { q: 'INVEST "E" staat voor:',
        opts: ['Executable', 'Efficient', 'Estimable', 'Expandable'],
        correct: 2, explanation: 'Estimable = de user story moet duidelijk genoeg zijn zodat het team een inschatting kan maken van de benodigde tijd en complexiteit.' },
      { q: 'Acceptance criteria gebruiken de structuur:',
        opts: ['If – Then – Else', 'Given – When – Then', 'Start – Process – End', 'Input – Output – Validation'],
        correct: 1, explanation: 'Given (context) – When (actie) – Then (verwacht resultaat). Dit maakt criteria testbaar en ondubbelzinnig.' }
    ]
  },

  /* ── HOOFDSTUK 6: BUSINESS PROCESS MANAGEMENT ──────────── */
  {
    id: 'bpm', num: '06',
    title: 'Business Process Management', icon: '🔄',
    color: '#a0421a', colorLight: '#fdf0eb',
    desc: 'BPMN-methodologie, procesmodellering en kwaliteit.',
    summary: `
      <section class="sum-section">
        <h2>6.1 Definitie &amp; Concepten</h2>
        <div class="concept-grid">
          <div class="concept-card">
            <h3>Proces</h3>
            <p>Een opeenvolging van gebeurtenissen (stappen) die leiden tot een specifiek resultaat.</p>
          </div>
          <div class="concept-card">
            <h3>Business Proces</h3>
            <p>Een aaneenschakeling van stappen uitgevoerd door mensen — samenwerking tussen business- en technische omgeving.</p>
          </div>
          <div class="concept-card">
            <h3>Generic Business Process</h3>
            <p>Gemeenschappelijke naam: <strong>trigger + to + resultaat</strong><br>Voorbeeld: "Order to Cash"</p>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Categorie</th><th>Uitleg</th><th>Voorbeeld</th></tr></thead>
            <tbody>
              <tr><td><strong>Core processen</strong></td><td>Kern van de business</td><td>Orderbeheer</td></tr>
              <tr><td><strong>Support processen</strong></td><td>Ondersteunen de core</td><td>Onboarding medewerker</td></tr>
              <tr><td><strong>Management processen</strong></td><td>Policy, planning, monitoring</td><td>Strategische planning</td></tr>
            </tbody>
          </table>
        </div>
        <div class="info-box">
          <strong>Procespiramide (van top naar basis):</strong> Actieve gemanagede processen → Gedocumenteerde processen → Processen waarvan naam gekend is → Onbekende processen.
        </div>

        <h3>Business Process Lifecycle</h3>
        <div class="tag-list">
          <span class="tag dark">1. Design &amp; Analysis</span>
          <span class="tag dark">2. Configuration &amp; Implementation</span>
          <span class="tag dark">3. Enactment (uitvoering)</span>
          <span class="tag dark">4. Evaluatie</span>
        </div>
      </section>

      <section class="sum-section">
        <h2>6.2 BPMN Methodologie (8 stappen)</h2>
        <ol class="steps-list">
          <li><strong>Processcope bepalen:</strong> standpunt kiezen, wie is de begunstigde, start/stop, instance.</li>
          <li><strong>High level map:</strong> max. 8–10 belangrijkste activiteiten.</li>
          <li><strong>Happy path:</strong> alles gaat als gepland + end-events toevoegen.</li>
          <li><strong>Exception paths:</strong> waar kan het mislopen? Geen overkill aan excepties.</li>
          <li><strong>Voeg pools toe:</strong> wie doet wat? Third parties → blackbox pool.</li>
          <li><strong>Subprocessen verfijnen:</strong> let op: meerdere end-events → gateway in hoofdproces.</li>
          <li><strong>Message flows toevoegen:</strong> met labels.</li>
          <li><strong>Herhaal stap 6 en 7.</strong></li>
        </ol>
      </section>

      <section class="sum-section">
        <h2>6.3 Analyse &amp; Kwaliteit</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Kwaliteitsaspect</th><th>Vraag</th></tr></thead>
            <tbody>
              <tr><td><strong>Semantische kwaliteit</strong></td><td>Komt het model overeen met de realiteit?</td></tr>
              <tr><td><strong>Syntactische kwaliteit</strong></td><td>Is het model correct (geen ontwerp-fouten)?</td></tr>
              <tr><td><strong>Pragmatische kwaliteit</strong></td><td>Is het model leesbaar en begrijpelijk?</td></tr>
              <tr><td><strong>Performantie</strong></td><td>Beantwoordt het kwantitatieve vragen?</td></tr>
            </tbody>
          </table>
        </div>
        <div class="concept-grid">
          <div class="concept-card">
            <h3>Soundness — element niveau</h3>
            <p><em>Structural sound:</em> worden elementen correct gebruikt (gateways, taken, …)?</p>
          </div>
          <div class="concept-card">
            <h3>Soundness — model niveau</h3>
            <ul>
              <li><strong>Option to complete:</strong> geen deadlocks, geen livelocks</li>
              <li><strong>Proper completion:</strong> geen ongewilde herhalingen (unbounded)</li>
              <li><strong>No dead activities</strong></li>
            </ul>
          </div>
        </div>
      </section>
    `,
    questions: [
      { q: 'Hoe wordt een Generic Business Process benoemd?',
        opts: ['actie + by + actor', 'trigger + to + resultaat', 'start + process + end', 'input + transform + output'],
        correct: 1, explanation: 'Generic business processes worden benoemd als "trigger + to + resultaat", bijv. "Order to Cash" of "Hire to Retire".' },
      { q: 'Wat staat bovenaan de procespiramide?',
        opts: ['Onbekende processen', 'Processen waarvan alleen de naam gekend is', 'Gedocumenteerde processen', 'Actieve, gemanagede processen'],
        correct: 3, explanation: 'De piramide van top naar basis: Actief gemanaged → Gedocumenteerd → Naam gekend → Onbekend. De minderheid van processen wordt actief beheerd.' },
      { q: 'Wat is de EERSTE stap in de BPMN-methodologie?',
        opts: ['De happy path tekenen', 'Message flows toevoegen', 'Processcope bepalen', 'Subprocessen verfijnen'],
        correct: 2, explanation: 'Je begint altijd met het bepalen van de scope: vanuit welk standpunt, wie is de begunstigde, waar start/stopt het proces.' },
      { q: '"Happy path" in BPMN betekent:',
        opts: ['Het kortste pad door het proces', 'Alles gaat als gepland zonder uitzonderingen', 'Het pad met de meeste gateways', 'Het pad dat de klant het snelst bedient'],
        correct: 1, explanation: 'De happy path modelleer je eerst: het ideale scenario waarbij alles gaat zoals gepland. Daarna voeg je exception paths toe.' },
      { q: 'Een "deadlock" in een BPMN-model is:',
        opts: ['Een taak die te lang duurt', 'Wachten op een event dat nooit komt', 'Een taak die twee keer uitgevoerd wordt', 'Een end-event zonder label'],
        correct: 1, explanation: 'Deadlock = het proces wacht op iets wat nooit zal komen. Dit is een fout in het model (onderdeel van behavioural soundness).' },
      { q: 'Semantische kwaliteit van een procesmodel beantwoordt de vraag:',
        opts: ['Is het model syntactisch correct?', 'Is het model leesbaar?', 'Komt het model overeen met de realiteit?', 'Beantwoordt het kwantitatieve vragen?'],
        correct: 2, explanation: 'Semantische kwaliteit = weerspiegelt het model wat er in werkelijkheid gebeurt? Het is de meest fundamentele kwaliteitsvraag.' },
      { q: 'Wanneer voeg je een "blackbox pool" toe?',
        opts: ['Als een subprocess te complex is', 'Als er een derde partij bij betrokken is', 'Als er een timer event nodig is', 'Als twee activiteiten parallel lopen'],
        correct: 1, explanation: 'Een blackbox pool gebruik je voor externe partijen (third parties) waarvan je de interne processen niet kent of niet wil modelleren.' },
      { q: 'Als een subprocess eindigt in meerdere end-events, dan moet je in het hoofdproces…',
        opts: ['Een extra subproces toevoegen', 'Een gateway toevoegen', 'De end-events samenvoegen', 'Een timer event plaatsen'],
        correct: 1, explanation: 'Als een subprocess meerdere eindes heeft, voeg je in het hoofdproces een (exclusieve of event-based) gateway toe om de verschillende uitkomsten op te vangen.' }
    ]
  },

  /* ── BPMN: INTERMEDIATE EVENTS ─────────────────────────── */
  {
    id: 'events', num: '06b',
    title: 'BPMN: Intermediate Events', icon: '⚡',
    color: '#1a5c7a', colorLight: '#e6f2f8',
    desc: 'Timer, message, signaal, error, event-based gateway.',
    summary: `
      <section class="sum-section">
        <h2>2.1 Intermediate Events — Overzicht</h2>
        <p>Een intermediate event geeft aan dat er <strong>iets kan gebeuren binnen de normale flow</strong> (bericht ontvangen, wachten op tijdstip, taak onderbreken, …).</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Type</th><th>Icoon</th><th>Gedrag</th></tr></thead>
            <tbody>
              <tr><td><strong>Throwing event</strong></td><td>Gevuld icoon</td><td>Genereert een trigger — onmiddellijk. Timer kan niet worden "gegooid". Error alleen via end event.</td></tr>
              <tr><td><strong>Catching event</strong></td><td>Leeg icoon</td><td>Wacht tot een gebeurtenis optreedt. Dan pas gaat het proces verder.</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Boundary Intermediate Event</h3>
        <p>Staat op een activiteit of subproces. Als de activiteit optreedt tijdens de uitvoering van het gekoppelde event, volgt de sequence flow van het boundary event. Kan <strong>alleen een catching event</strong> zijn.</p>
        <div class="concept-grid">
          <div class="concept-card">
            <h3>Interrupting (volle lijn)</h3>
            <p>De host taak wordt <strong>gestopt</strong>. Alleen het pad vanuit het boundary event wordt gevolgd.</p>
          </div>
          <div class="concept-card">
            <h3>Non-interrupting (stippellijn)</h3>
            <p>De host taak <strong>loopt door</strong>. Zowel het normale pad als het boundary-pad worden gevolgd → parallel.</p>
          </div>
        </div>
      </section>

      <section class="sum-section">
        <h2>2.2 Timer Events</h2>
        <div class="concept-grid">
          <div class="concept-card">
            <h3>Catching timer event</h3>
            <p>Begint wanneer flow aankomt. Heeft een bepaalde duurtijd. Gebruik voor uitstel of wachten tot specifiek tijdstip.</p>
            <div class="info-box">Niet gebruiken om aan te duiden hoe lang een taak duurt!</div>
          </div>
          <div class="concept-card">
            <h3>Timer boundary event</h3>
            <p>Op een taak of subproces. Interrupting: stopt de host taak. Non-interrupting: beide paden lopen door.</p>
          </div>
        </div>
      </section>

      <section class="sum-section">
        <h2>2.3 Message &amp; Communicatie</h2>
        <div class="rule-box">
          Het versturen en ontvangen van berichten is <strong>nooit binnen dezelfde pool</strong>. Er is altijd een sender en een receiver.
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Concept</th><th>Gebruik</th></tr></thead>
            <tbody>
              <tr><td><strong>Message throwing event</strong></td><td>Automatisch bericht sturen (auto-reply, registratie)</td></tr>
              <tr><td><strong>Send task</strong></td><td>Alleen die actie in de taak — kan ook boundary event krijgen</td></tr>
              <tr><td><strong>Message catching event</strong></td><td>Wachten op asynchrone berichten</td></tr>
              <tr><td><strong>Receive task</strong></td><td>Wacht tot specifiek bericht aankomt — gebruik voor boundary events</td></tr>
            </tbody>
          </table>
        </div>
        <div class="concept-grid">
          <div class="concept-card">
            <h3>Message Boundary Events</h3>
            <p><strong>Unsolicited messages:</strong> onverwacht bericht. Kan interrupting of non-interrupting zijn. Voorbeeld: annulering van een order.</p>
          </div>
        </div>
      </section>

      <section class="sum-section">
        <h2>2.4 Event-Based Gateway</h2>
        <div class="rule-box">
          Richting bepaald door een <strong>toekomstig event</strong> — niet op basis van huidige data (dat is een XOR gateway). Altijd maar 1 pad actief.
        </div>
        <p>Gebruik wanneer je niet weet wat er eerst zal komen (bv. "Je krijgt een antwoord" of "7 dagen verstrijken").</p>
      </section>

      <section class="sum-section">
        <h2>2.5 Signaal Events &amp; 2.6 Errors</h2>
        <div class="compare-row">
          <div class="compare-col">
            <h4>📡 Signaal Events</h4>
            <p>Kunnen zowel <strong>binnen als buiten de pool</strong> gaan (message events gaan altijd buiten de pool). Koppeling via hetzelfde label — geen message flows.</p>
            <p><em>Gebruik voor:</em> meerdere onbekende ontvangers, subscription-scenario's, synchronisatie van paden.</p>
          </div>
          <div class="compare-col">
            <h4>⚡ Error Events &amp; Escalatie</h4>
            <p><strong>Error end event</strong> in subproces → stopt het hele subproces, ook andere actieve paden.</p>
            <p><strong>Error catching event</strong> in hoofdproces → vangt error op via hetzelfde label.</p>
            <p><strong>Escalation event</strong> = voor uitzonderingen die geen fouten zijn. Ondersteunt ook non-interrupting boundary events.</p>
          </div>
        </div>
      </section>
    `,
    questions: [
      { q: 'Wat doet een throwing (intermediate) event?',
        opts: ['Wacht tot een event optreedt', 'Genereert een trigger, onmiddellijk', 'Stopt de huidige taak', 'Sluit het subproces af'],
        correct: 1, explanation: 'Een throwing event genereert een trigger die ergens anders kan worden opgevangen. Dit gebeurt onmiddellijk.' },
      { q: 'Een boundary intermediate event kan ALLEEN zijn:',
        opts: ['Een throwing event', 'Een catching event', 'Zowel throwing als catching', 'Alleen een timer event'],
        correct: 1, explanation: 'Een boundary event kan per definitie alleen een catching event zijn — het wacht op iets dat optreedt tijdens de uitvoering van de host taak.' },
      { q: 'Een interrupting boundary event zorgt ervoor dat…',
        opts: ['Beide paden tegelijk worden gevolgd', 'De host taak stopt en alleen het boundary-pad verder gaat', 'Het proces wordt gepauzeerd maar niet gestopt', 'Een nieuw subproces start naast de huidige taak'],
        correct: 1, explanation: 'Interrupting = de host taak wordt gestopt. Alleen het pad vanuit het boundary event wordt verder gevolgd.' },
      { q: 'Hoe verschilt een event-based gateway van een XOR gateway?',
        opts: ['Ze zijn identiek', 'Event-based: richting bepaald door een toekomstig event; XOR: gebaseerd op huidige data', 'XOR gateway wacht op een event; event-based kijkt naar data', 'Event-based heeft altijd meer dan 2 uitgangen'],
        correct: 1, explanation: 'XOR = data-gebaseerd (de taak vóór de gateway bepaalt de richting). Event-based = een toekomstig event (bericht of timer) bepaalt welk pad wordt gevolgd.' },
      { q: 'Message flows in BPMN gaan:',
        opts: ['Altijd binnen dezelfde pool', 'Nooit tussen pools', 'Altijd tussen verschillende pools', 'Alleen tussen subprocessen'],
        correct: 2, explanation: 'Messages worden verstuurd en ontvangen tussen verschillende pools. Je kan nooit een message sturen naar iemand in dezelfde pool.' },
      { q: 'Signaal events vs. message events: wat is het verschil?',
        opts: ['Signalen gaan altijd buiten de pool; messages kunnen ook binnen', 'Signalen kunnen zowel binnen als buiten de pool; messages gaan altijd buiten de pool', 'Ze zijn functioneel identiek', 'Signalen zijn sneller dan messages'],
        correct: 1, explanation: 'Signal events kunnen worden uitgestuurd naar iedereen (binnen of buiten de pool). Message events gaan altijd naar een specifieke ontvanger in een andere pool.' },
      { q: 'Een error end event in een subproces zorgt voor:',
        opts: ['Alleen de huidige taak stopt', 'Het subproces pauzeert tijdelijk', 'Het hele subproces stopt, ook alle andere actieve paden', 'Alleen het pad met de error stopt'],
        correct: 2, explanation: 'Een error end event stopt het volledige subproces — ook andere actieve parallelle paden. Dit is anders dan een normale end event.' }
    ]
  },

  /* ── BPMN: ADVANCED SYMBOLS ────────────────────────────── */
  {
    id: 'advanced', num: '06c',
    title: 'BPMN: Advanced Symbols', icon: '🔬',
    color: '#5c6a1a', colorLight: '#f2f4e6',
    desc: 'Loops, multi-instance, ad-hoc, event subprocess, link events.',
    summary: `
      <section class="sum-section">
        <h2>1.1 Iteraties &amp; Herhalingen</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Type</th><th>Symbool</th><th>Programmeer-equivalent</th><th>Kenmerken</th></tr></thead>
            <tbody>
              <tr><td><strong>Loop</strong></td><td>↺ (pijltje)</td><td>DO … WHILE</td><td>Aantal herhalingen onbekend op voorhand. Sequentieel. Herhaalt tot voorwaarde behaald.</td></tr>
              <tr><td><strong>Parallel multi-instance</strong></td><td>||| (3 verticale lijnen)</td><td>FOR EACH … DO (parallel)</td><td>Taken tegelijk uitgevoerd. Aantal gekend per instance.</td></tr>
              <tr><td><strong>Sequential multi-instance</strong></td><td>≡ (3 horizontale lijnen)</td><td>FOR EACH … DO (serieel)</td><td>1 voor 1 uitgevoerd. Aantal gekend per instance.</td></tr>
            </tbody>
          </table>
        </div>
        <div class="rule-box">
          <strong>Multi-instance:</strong> De taak is compleet wanneer álle iteraties klaar zijn.<br>
          Een interrupting boundary event sluit <em>alle</em> iteraties tegelijk af.
        </div>
        <div class="concept-card">
          <h3>Multi-instance Pool</h3>
          <p>Combinatie van een proces dat 1× en een proces dat meerdere keren wordt uitgevoerd. Voorbeeld: aanwervingsproces — 1 vacature, maar meerdere kandidaten.</p>
        </div>
      </section>

      <section class="sum-section">
        <h2>1.2 Ad-hoc subproces &amp; Parallel box</h2>
        <div class="compare-row">
          <div class="compare-col">
            <h4>~ Ad-hoc subproces</h4>
            <ul>
              <li>Activiteiten worden in <strong>willekeurige volgorde</strong> uitgevoerd</li>
              <li>Activiteiten kunnen 0, 1 of meerdere keren uitgevoerd worden</li>
              <li>Symbool: <strong>~</strong> (tilde) onderaan</li>
              <li>Geen start-/eindevent</li>
            </ul>
          </div>
          <div class="compare-col">
            <h4>☐ Parallel box</h4>
            <ul>
              <li>Alle activiteiten worden <strong>exact 1× uitgevoerd</strong></li>
              <li>Geen vaste volgorde</li>
              <li>Symbool: geen tilde</li>
              <li>Geen start-/eindevent</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="sum-section">
        <h2>1.3 Event Subprocess</h2>
        <p>Alternatief voor subproces + boundary event + exception flow.</p>
        <div class="concept-card">
          <ul>
            <li>Begint met een <strong>intermediate event</strong> (geen start event)</li>
            <li>Geen inkomende of uitgaande flows</li>
            <li>Border = <strong>stippellijn</strong></li>
            <li>Kan zowel <strong>interrupting als non-interrupting</strong> zijn</li>
          </ul>
        </div>
      </section>

      <section class="sum-section">
        <h2>1.4 Link Events &amp; 1.5 Conditional Events</h2>
        <div class="concept-grid">
          <div class="concept-card">
            <h3>Link Events</h3>
            <p>Visueel hulpmiddel — geen echt event. Gebruik waar een sequence flow zou staan. Labels moeten gelijk zijn (throwing ↔ catching).</p>
          </div>
          <div class="concept-card">
            <h3>Conditional Events</h3>
            <p>Business rule event. Gebaseerd op een <strong>conditie die permanent gemonitord</strong> wordt. Voorbeeld: "oven komt op temperatuur".</p>
          </div>
        </div>
      </section>
    `,
    questions: [
      { q: 'Een loop in BPMN is equivalent aan welk programmeerparadigma?',
        opts: ['FOR EACH … DO', 'WHILE … DO (check eerst)', 'DO … WHILE (voer eerst uit, check daarna)', 'REPEAT … UNTIL'],
        correct: 2, explanation: 'Een loop herhaalt de taak en controleert daarna de eindconditie — vergelijkbaar met DO…WHILE. Het aantal herhalingen is vooraf onbekend.' },
      { q: 'Parallel multi-instance is equivalent aan:',
        opts: ['DO … WHILE', 'IF … THEN … ELSE', 'FOR EACH … DO (parallel uitvoering)', 'REPEAT … UNTIL'],
        correct: 2, explanation: 'Multi-instance = voor elke instantie (bv. elk product in een order) voer je dezelfde actie uit. Parallel = allemaal tegelijkertijd.' },
      { q: 'Het symbool "~" (tilde) onderaan een subproces betekent:',
        opts: ['Het is een parallel box', 'Het is een event subprocess', 'Het is een ad-hoc subproces', 'Het is een collapsed subprocess'],
        correct: 2, explanation: 'De tilde "~" is het symbool voor een ad-hoc subproces — activiteiten in willekeurige volgorde, 0 tot meerdere keren uitvoerbaar.' },
      { q: 'In een event subprocess begint het subproces met:',
        opts: ['Een regulier start event', 'Een intermediate event', 'Een message van buiten', 'Een gateway'],
        correct: 1, explanation: 'Een event subprocess heeft geen start event maar begint direct met een intermediate event. De border is een stippellijn.' },
      { q: 'Link events zijn:',
        opts: ['Echte events die berichten sturen', 'Visuele hulpmiddelen om het diagram overzichtelijk te houden', 'Timer-gerelateerde events', 'Alternatief voor message flows'],
        correct: 1, explanation: 'Link events zijn geen echte BPMN-events maar visuele hulpmiddelen. Ze vervangen een lange sequence flow. Labels moeten gelijk zijn.' },
      { q: 'Hoe verschilt een ad-hoc subproces van een parallel box?',
        opts: ['Ad-hoc: vaste volgorde; parallel box: willekeurig', 'Ad-hoc: activiteiten willekeurig en 0–n keer; parallel box: elk exact 1 keer', 'Ze zijn identiek maar hebben een ander symbool', 'Parallel box: willekeurig en 0–n keer; ad-hoc: exact 1 keer per activiteit'],
        correct: 1, explanation: 'Ad-hoc subproces: willekeurige volgorde, activiteiten kunnen 0, 1 of meerdere keren uitgevoerd worden. Parallel box: willekeurige volgorde, maar elke activiteit exact 1 keer.' }
    ]
  },

  /* ── HOOFDSTUK 9: SECURITY ──────────────────────────────── */
  {
    id: 'security', num: '09',
    title: 'Security', icon: '🔒',
    color: '#7a1a3a', colorLight: '#f8e8ee',
    desc: 'Cybersecurity, risico\'s, bedreigingen, STRIDE, NIST.',
    summary: `
      <section class="sum-section">
        <h2>9.1 Basisbegrippen</h2>
        <div class="concept-grid">
          <div class="concept-card">
            <h3>ENISA-schema</h3>
            <ul>
              <li><strong>Threats</strong> — bedreigingen</li>
              <li><strong>Vulnerability</strong> — kwetsbaarheden</li>
              <li><strong>Risk</strong> — risico's</li>
            </ul>
          </div>
          <div class="concept-card">
            <h3>Risico-formule</h3>
            <div class="rule-box"><strong>Risico = Likelihood × Impact</strong></div>
            <p>Een risico bestaat alleen als er een asset is.<br>Bedreiging wil de asset misbruiken.<br>Kwetsbaarheid geeft de kans om dat te doen.</p>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Risico-strategie</th><th>Betekenis</th></tr></thead>
            <tbody>
              <tr><td><strong>Avoid</strong></td><td>Het niet doen</td></tr>
              <tr><td><strong>Mitigate</strong></td><td>Het risico verkleinen</td></tr>
              <tr><td><strong>Transfer</strong></td><td>Iemand anders het laten doen (bv. verzekering)</td></tr>
              <tr><td><strong>Accept</strong></td><td>Het risico accepteren met de mogelijke gevolgen</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sum-section">
        <h2>Social Engineering &amp; Phishing</h2>
        <p><strong>Social engineering</strong> = cyberaanval waarbij een mens (niet een systeem) het doelwit is — "people hacking".</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Type</th><th>Doelgroep</th><th>Kenmerken</th></tr></thead>
            <tbody>
              <tr><td><strong>General Phishing</strong></td><td>Groot publiek</td><td>Massaal, weinig gericht, fouten in berichten</td></tr>
              <tr><td><strong>Spearphishing</strong></td><td>Specifieke persoon of klein groep</td><td>Beter uitgewerkt, gericht op specifieke organisatie</td></tr>
              <tr><td><strong>Whaling</strong></td><td>Hoogwaardige individuen (C-suite)</td><td>Extreem goed uitgewerkt, moeilijk te herkennen</td></tr>
            </tbody>
          </table>
        </div>
        <div class="rule-box">
          <strong>3-2-1 Backup Regel:</strong> 3 kopieën · 2 verschillende media · 1 off-site kopie.
        </div>
      </section>

      <section class="sum-section">
        <h2>CIA &amp; Triple A</h2>
        <div class="concept-grid">
          <div class="concept-card">
            <h3>CIA-triad</h3>
            <ul>
              <li><strong>C</strong>onfidentiality</li>
              <li><strong>I</strong>ntegriteit</li>
              <li><strong>A</strong>vailability</li>
            </ul>
          </div>
          <div class="concept-card">
            <h3>Triple A (wat beschermen)</h3>
            <ul>
              <li><strong>Authentication</strong> — ben ik wie ik zeg dat ik ben?</li>
              <li><strong>Authorization</strong> — welke rechten/rollen?</li>
              <li><strong>Accounting</strong> — registreer wat een gebruiker doet</li>
            </ul>
            <p><strong>Non-repudiation:</strong> je kan niet ontkennen dat je iets gedaan hebt — er is bewijs.</p>
          </div>
        </div>
      </section>

      <section class="sum-section">
        <h2>STRIDE Threat Model</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Letter</th><th>Bedreiging</th><th>Geschonden eigenschap</th><th>Definitie</th></tr></thead>
            <tbody>
              <tr><td><strong>S</strong></td><td>Spoofing</td><td>Authentication</td><td>Zich voordoen als iemand anders</td></tr>
              <tr><td><strong>T</strong></td><td>Tampering</td><td>Integrity</td><td>Data of systeem aanpassen</td></tr>
              <tr><td><strong>R</strong></td><td>Repudiation</td><td>Non-repudiation</td><td>Ontkennen dat je iets gedaan hebt</td></tr>
              <tr><td><strong>I</strong></td><td>Information Disclosure</td><td>Confidentiality</td><td>Info geven aan onbevoegden</td></tr>
              <tr><td><strong>D</strong></td><td>Denial of Service</td><td>Availability</td><td>Resources uitputten zodat service onbeschikbaar wordt</td></tr>
              <tr><td><strong>E</strong></td><td>Elevation of Privilege</td><td>Authorization</td><td>Meer rechten krijgen dan toegestaan</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="sum-section">
        <h2>NIST Cybersecurity Framework (V2)</h2>
        <div class="tag-list">
          <span class="tag dark">1. Govern — RACI opstellen, rollen definiëren</span>
          <span class="tag dark">2. Identify — welke assets, wat beschermen?</span>
          <span class="tag dark">3. Protect — hoe de assets beschermen?</span>
          <span class="tag dark">4. Detect — monitoring, aanvallen detecteren</span>
          <span class="tag dark">5. Respond — klaar zijn om te reageren</span>
          <span class="tag dark">6. Recover — recovery plan, terug up &amp; running</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Security Control</th><th>Doel</th></tr></thead>
            <tbody>
              <tr><td><strong>Preventive</strong></td><td>Aanvallen voorkomen (firewall, MFA, policies)</td></tr>
              <tr><td><strong>Detective</strong></td><td>Aanvallen detecteren (IDS, CCTV, audit logs)</td></tr>
              <tr><td><strong>Corrective</strong></td><td>Schade herstellen (patching, recovery plan)</td></tr>
              <tr><td><strong>Deterrent</strong></td><td>Afschrikken (waarschuwingsborden, contractuele gevolgen)</td></tr>
              <tr><td><strong>Compensation</strong></td><td>Alternatieve maatregelen als primaire controle faalt</td></tr>
            </tbody>
          </table>
        </div>
        <div class="info-box">
          <strong>Zero-day:</strong> Kwetsbaarheid die nog niet gekend is bij de maker van het product.<br>
          <strong>Exploit:</strong> Stukjes code die automatisch een kwetsbaarheid misbruiken.
        </div>
      </section>
    `,
    questions: [
      { q: 'Hoe bereken je een risico?',
        opts: ['Threat × Vulnerability', 'Impact ÷ Likelihood', 'Likelihood × Impact', 'Threat + Asset'],
        correct: 2, explanation: 'Risico = Likelihood (kans op voorkomen) × Impact (gevolgen). Een risico bestaat alleen als er een asset is die bedreigd kan worden.' },
      { q: 'Whaling is een phishing-aanval gericht op:',
        opts: ['Zo veel mogelijk gewone gebruikers', 'Medewerkers van een specifieke afdeling', 'Hoogwaardige individuen zoals CEO\'s', 'IT-medewerkers'],
        correct: 2, explanation: 'Whaling = meest gerichte vorm van phishing. Gericht op C-suite executives. Berichten zijn extreem goed uitgewerkt en moeilijk te herkennen.' },
      { q: 'De 3-2-1 backup-regel houdt in:',
        opts: ['3 dagelijkse, 2 wekelijkse, 1 maandelijkse backup', '3 kopieën, op 2 verschillende media, waarvan 1 off-site', '3 backups on-site, 2 in de cloud, 1 op tape', '3 uur, 2 uur, 1 uur hersteltiid'],
        correct: 1, explanation: '3 kopieën (inclusief het origineel), op 2 verschillende opslagmedia, waarvan minstens 1 kopie off-site (bijv. cloud of ander gebouw).' },
      { q: 'CIA in cybersecurity staat voor:',
        opts: ['Control, Integrity, Access', 'Confidentiality, Integrity, Availability', 'Compliance, Identification, Authentication', 'Cyber, Incident, Analysis'],
        correct: 1, explanation: 'De CIA-triad: Confidentiality (vertrouwelijkheid), Integrity (integriteit) en Availability (beschikbaarheid) — de drie kernpijlers van informatiebeveiliging.' },
      { q: 'STRIDE "S" staat voor Spoofing. Welke eigenschap wordt geschonden?',
        opts: ['Availability', 'Authorization', 'Authentication', 'Confidentiality'],
        correct: 2, explanation: 'Spoofing = je doet je voor als iemand anders → Authentication (authenticatie) wordt geschonden.' },
      { q: 'STRIDE "D" staat voor Denial of Service. Welke eigenschap wordt geschonden?',
        opts: ['Confidentiality', 'Integrity', 'Non-repudiation', 'Availability'],
        correct: 3, explanation: 'DoS = resources uitputten zodat de service onbeschikbaar wordt → Availability (beschikbaarheid) wordt aangevallen.' },
      { q: 'Wat is een "zero-day" kwetsbaarheid?',
        opts: ['Een kwetsbaarheid die minder dan 24 uur oud is', 'Een kwetsbaarheid die nog onbekend is bij de maker van het product', 'Een kwetsbaarheid die al is gepatcht', 'Een kwetsbaarheid zonder exploit'],
        correct: 1, explanation: 'Zero-day = een beveiligingsfout die nog niet bekend is bij de leverancier/maker. Er is (nog) geen patch beschikbaar.' },
      { q: 'Welke stap volgt na "Identify" in het NIST Cybersecurity Framework?',
        opts: ['Govern', 'Detect', 'Protect', 'Respond'],
        correct: 2, explanation: 'NIST volgorde: Govern → Identify → Protect → Detect → Respond → Recover. Na het identificeren van assets bescherm je ze.' },
      { q: 'Wat is het verschil tussen een Auditor en een Penetration Tester?',
        opts: ['Auditor test de technische implementatie; pentester controleert documentatie', 'Ze doen exact hetzelfde', 'Auditor controleert documentatie en processen; pentester test of de implementatie ook effectief werkt', 'Pentester werkt enkel intern; auditor extern'],
        correct: 2, explanation: 'Auditor = focus op documentatie, processen en compliance (is het wettelijk in orde?). Penetration tester = test of wat is gedocumenteerd ook effectief is geïmplementeerd.' },
      { q: '"Non-repudiation" betekent:',
        opts: ['Je kan ontkennen dat je iets gedaan hebt', 'Niemand kan iets doen zonder toestemming', 'Je kan niet ontkennen dat je iets gedaan hebt — er is bewijs', 'Alle acties worden geanonimiseerd'],
        correct: 2, explanation: 'Non-repudiation (niet-weerlegbaarheid) = er is voldoende bewijs dat een persoon een bepaalde actie heeft uitgevoerd, zodat die persoon het niet kan ontkennen.' }
    ]
  }

];
let activeChapterId = CHAPTERS[0].id;
let activeTab = 'summary';
let quizState = {}; // { chapterId: { answers: {qIndex: optIndex}, locked: {qIndex: bool} } }

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  buildSidebar();
  initQuizState();
  loadChapter(CHAPTERS[0].id);
  bindTabBar();
  bindHamburger();
  document.getElementById('resetQuizBtn').addEventListener('click', resetQuiz);
});

/* ============================================================
   SIDEBAR
   ============================================================ */
function buildSidebar() {
  const nav = document.getElementById('sidebarNav');
  nav.innerHTML = CHAPTERS.map(ch => `
    <div class="nav-item" data-id="${ch.id}">
      <span class="nav-num">${ch.num}</span>
      <span class="nav-icon">${ch.icon}</span>
      <span class="nav-label">${ch.title}</span>
      <span class="nav-badge">${ch.questions.length}v</span>
    </div>
  `).join('');
  nav.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', () => {
      loadChapter(el.dataset.id);
      closeSidebar();
    });
  });
}

function setActiveNavItem(id) {
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.id === id);
  });
}

/* ============================================================
   CHAPTER LOADING
   ============================================================ */
function loadChapter(id) {
  const ch = CHAPTERS.find(c => c.id === id);
  if (!ch) return;
  activeChapterId = id;

  // Apply chapter color to CSS variable
  document.documentElement.style.setProperty('--ch', ch.color);
  document.documentElement.style.setProperty('--ch-light', ch.colorLight);

  // Update hero
  document.getElementById('heroTag').textContent = `Hoofdstuk ${ch.num}`;
  document.getElementById('heroTitle').textContent = ch.title;
  document.getElementById('heroDesc').textContent = ch.desc;
  document.getElementById('heroMeta').innerHTML =
    `<span class="hero-badge">📖 Samenvatting</span>
     <span class="hero-badge">❓ ${ch.questions.length} oefenvragen</span>`;

  // Tab color
  document.querySelectorAll('.tab.active').forEach(t => {
    t.style.background = ch.color;
  });

  // Load summary
  document.getElementById('summaryPanel').innerHTML = ch.summary;

  // Render quiz for this chapter
  renderQuiz(ch);

  // Switch to current active tab
  switchTab(activeTab);

  // Update sidebar
  setActiveNavItem(id);
}

/* ============================================================
   TAB SWITCHING
   ============================================================ */
function bindTabBar() {
  document.getElementById('tabBar').addEventListener('click', e => {
    const btn = e.target.closest('.tab');
    if (!btn) return;
    switchTab(btn.dataset.tab);
  });
}

function switchTab(tab) {
  activeTab = tab;
  const ch = CHAPTERS.find(c => c.id === activeChapterId);

  document.querySelectorAll('.tab').forEach(t => {
    const isActive = t.dataset.tab === tab;
    t.classList.toggle('active', isActive);
    t.style.background = isActive ? (ch ? ch.color : '') : '';
    t.style.color = isActive ? '#fff' : '';
  });

  document.getElementById('summaryPanel').classList.toggle('hidden', tab !== 'summary');
  document.getElementById('quizPanel').classList.toggle('hidden', tab !== 'quiz');
}

/* ============================================================
   QUIZ STATE
   ============================================================ */
function initQuizState() {
  CHAPTERS.forEach(ch => {
    quizState[ch.id] = { answers: {}, locked: {} };
  });
}

function resetQuiz() {
  const ch = CHAPTERS.find(c => c.id === activeChapterId);
  if (!ch) return;
  quizState[ch.id] = { answers: {}, locked: {} };
  renderQuiz(ch);
  updateScoreBar(ch);
}

/* ============================================================
   QUIZ RENDERING
   ============================================================ */
function renderQuiz(ch) {
  const container = document.getElementById('quizQuestions');
  container.innerHTML = ch.questions.map((q, qi) => renderQuestion(q, qi, ch.id)).join('');

  // Bind click handlers
  container.querySelectorAll('.q-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      const qi = parseInt(btn.dataset.qi);
      const oi = parseInt(btn.dataset.oi);
      handleAnswer(ch, qi, oi);
    });
  });

  // Restore any answered state
  const state = quizState[ch.id];
  Object.keys(state.locked).forEach(qi => {
    if (state.locked[qi]) {
      const chosen = state.answers[qi];
      const correct = ch.questions[qi].correct;
      applyAnswerUI(parseInt(qi), chosen, correct, ch.questions[qi].explanation);
    }
  });

  updateScoreBar(ch);
}

function renderQuestion(q, qi, chId) {
  const letters = ['A', 'B', 'C', 'D'];
  const optsHtml = q.opts.map((opt, oi) => `
    <button class="q-opt" data-qi="${qi}" data-oi="${oi}" type="button">
      <span class="opt-letter">${letters[oi]}</span>
      <span>${opt}</span>
    </button>
  `).join('');

  return `
    <div class="q-card" id="qcard-${qi}">
      <div class="q-num">Vraag ${qi + 1}</div>
      <div class="q-text">${q.q}</div>
      <div class="q-options" id="qopts-${qi}">${optsHtml}</div>
    </div>
  `;
}

/* ============================================================
   QUIZ INTERACTION
   ============================================================ */
function handleAnswer(ch, qi, chosenOi) {
  const state = quizState[ch.id];
  if (state.locked[qi]) return; // already answered

  state.answers[qi] = chosenOi;
  state.locked[qi] = true;

  const correct = ch.questions[qi].correct;
  applyAnswerUI(qi, chosenOi, correct, ch.questions[qi].explanation);
  updateScoreBar(ch);
}

function applyAnswerUI(qi, chosenOi, correctOi, explanation) {
  const optsContainer = document.getElementById(`qopts-${qi}`);
  const card = document.getElementById(`qcard-${qi}`);
  if (!optsContainer || !card) return;

  const buttons = optsContainer.querySelectorAll('.q-opt');
  const isCorrect = chosenOi === correctOi;

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === chosenOi && isCorrect)  btn.classList.add('correct');
    if (i === chosenOi && !isCorrect) btn.classList.add('wrong');
    if (i === correctOi && !isCorrect) btn.classList.add('show-correct');
  });

  card.classList.add('answered');

  // Add explanation
  const expDiv = document.createElement('div');
  expDiv.className = `q-explanation ${isCorrect ? 'correct' : 'wrong'}`;
  expDiv.innerHTML = `<strong>${isCorrect ? '✅ Correct!' : '❌ Niet correct'}</strong>${explanation}`;
  card.appendChild(expDiv);

  // Scroll into view gently
  setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
}

/* ============================================================
   SCORE BAR
   ============================================================ */
function updateScoreBar(ch) {
  const state = quizState[ch.id];
  const total = ch.questions.length;
  const answered = Object.keys(state.locked).length;
  const correct = ch.questions.filter((q, qi) =>
    state.locked[qi] && state.answers[qi] === q.correct
  ).length;
  const wrong = answered - correct;
  const pct = total > 0 ? Math.round((answered / total) * 100) : 0;

  document.getElementById('quizScoreBar').innerHTML = `
    <div>
      <div class="score-label">Correct</div>
      <div class="score-num score-right">${correct}</div>
    </div>
    <div>
      <div class="score-label">Fout</div>
      <div class="score-num score-wrong">${wrong}</div>
    </div>
    <div>
      <div class="score-label">Beantwoord</div>
      <div class="score-num">${answered} / ${total}</div>
    </div>
    <div class="score-progress-wrap">
      <div class="score-label" style="margin-bottom:.3rem">Voortgang</div>
      <div class="score-track"><div class="score-fill" style="width:${pct}%"></div></div>
    </div>
  `;
}

/* ============================================================
   HAMBURGER / MOBILE SIDEBAR
   ============================================================ */
function bindHamburger() {
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('overlay');
  hamburger.addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
    overlay.classList.toggle('hidden');
  });
  overlay.addEventListener('click', closeSidebar);
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.add('hidden');
}
