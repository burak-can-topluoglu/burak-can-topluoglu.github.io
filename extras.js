(() => {
  const EMAIL = 'burak.can.topluoglu@outlook.com';

  const text = {
    en: {
      title: 'How an import works',
      steps: [
        ['Find the supplier', 'I contact raw material producers and look for alternative suppliers.'],
        ['Compare the offers', 'I check commercial proposals against product specifications and quality standards.'],
        ['Prepare the documents', 'I prepare and check invoices, packing lists, bills of lading and banking documents.'],
        ['Follow the customs process', 'I track customs, Ministry of Agriculture and Forestry rules and health certificates.']
      ],
      copy: 'Copy my address', copied: 'Address copied',
      note: 'You can write to me in Turkish, French or English.'
    },
    tr: {
      title: 'Bir ithalat nasıl ilerler?',
      steps: [
        ['Tedarikçiyi bulmak', 'Hammadde üreticileriyle yazışıyor, alternatif tedarikçiler araştırıyorum.'],
        ['Teklifleri karşılaştırmak', 'Ticari teklifleri ürün spesifikasyonlarına ve kalite standartlarına göre değerlendiriyorum.'],
        ['Belgeleri hazırlamak', 'Fatura, çeki listesi, konşimento ve banka belgelerini hazırlayıp kontrol ediyorum.'],
        ['Gümrük sürecini izlemek', 'Gümrük işlemlerini, Tarım ve Orman Bakanlığı kurallarını ve sağlık sertifikalarını takip ediyorum.']
      ],
      copy: 'Adresimi kopyala', copied: 'Adres kopyalandı',
      note: 'Bana Türkçe, Fransızca veya İngilizce yazabilirsiniz.'
    },
    fr: {
      title: 'Comment se déroule un import',
      steps: [
        ['Trouver le fournisseur', 'Je contacte les producteurs de matières premières et je cherche d’autres fournisseurs.'],
        ['Comparer les offres', 'J’évalue les offres commerciales selon les spécifications et les normes de qualité.'],
        ['Préparer les documents', 'Je prépare et vérifie factures, listes de colisage, connaissements et documents bancaires.'],
        ['Suivre la douane', 'Je suis la douane, les règles du ministère turc de l’Agriculture et des Forêts et les certificats sanitaires.']
      ],
      copy: 'Copier mon adresse', copied: 'Adresse copiée',
      note: 'Vous pouvez m’écrire en turc, en français ou en anglais.'
    }
  };

  document.head.insertAdjacentHTML('beforeend', `<style>
    .steps { list-style: none; padding: 0; }
    .steps li { position: relative; padding: 0 0 36px 36px; }
    .steps li:last-child { padding-bottom: 0; }
    .steps li::before {
      content: ""; position: absolute; left: 0; top: .6em;
      width: 11px; height: 11px; border: 2px solid var(--ice); border-radius: 50%;
    }
    .steps li:last-child::before { background: var(--ice); }
    .steps li:not(:last-child)::after {
      content: ""; position: absolute; left: 5px; top: calc(.6em + 17px); bottom: calc(-.6em + 6px);
      width: 1px; background: var(--mist);
    }
    .steps h3 { font-size: clamp(1.25rem, 2vw, 1.6rem); font-weight: 500; line-height: 1.35; }
    .steps p { max-width: 56ch; margin-top: 4px; color: var(--mist); }
    .top nav a[aria-current] { color: var(--ice); }
    .contact .copy {
      padding: 0; border: 0; background: none; color: inherit; font: inherit;
      text-decoration: underline; text-underline-offset: .25em; cursor: pointer;
    }
    .contact .copy:hover { text-decoration-thickness: 2px; }
    .contact .note { margin-top: 6px; }
  </style>`);

  // İthalat adımları
  const process = document.createElement('section');
  process.className = 'row';
  process.id = 'process';
  process.innerHTML = `
    <h2><span></span>
      <svg viewBox="0 0 96 64" aria-hidden="true"
        style="display:block;width:clamp(84px,9vw,120px);height:auto;margin-top:24px;fill:none;stroke-linecap:round">
        <g style="stroke:var(--mist);stroke-width:1.5">
          <circle cx="8" cy="52" r="4"/><circle cx="48" cy="32" r="4"/><circle cx="88" cy="12" r="4"/>
        </g>
        <path d="M12 52C30 52 26 32 44 32M52 32C70 32 66 12 84 12" style="stroke:var(--ice);stroke-width:2.5"/>
      </svg>
    </h2>
    <ol class="steps">${'<li><h3></h3><p></p></li>'.repeat(4)}</ol>`;
  document.getElementById('about').after(process);

  // E-postayı kopyalama
  const contact = document.getElementById('contact');
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.className = 'copy';
  copy.setAttribute('aria-live', 'polite');
  contact.querySelector('.actions').append(copy);

  const note = document.createElement('p');
  note.className = 'note';
  contact.append(note);

  const root = document.documentElement;
  const current = () => text[root.lang] || text.en;
  let timer = 0;

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copy.textContent = current().copied;
      clearTimeout(timer);
      timer = setTimeout(() => { copy.textContent = current().copy; }, 2500);
    } catch {
      // Kopyalama engelliyse adresi seçili hale getirir
      getSelection().selectAllChildren(contact.querySelector('.actions + p'));
    }
  });

  function translate() {
    const t = current();
    process.querySelector('h2 span').textContent = t.title;
    process.querySelectorAll('li').forEach((li, i) => {
      li.querySelector('h3').textContent = t.steps[i][0];
      li.querySelector('p').textContent = t.steps[i][1];
    });
    copy.textContent = t.copy;
    note.textContent = t.note;
  }
  translate();
  new MutationObserver(translate).observe(root, { attributes: true, attributeFilter: ['lang'] });

  // Menüde bulunulan bölümü vurgulama
  const links = [...document.querySelectorAll('.top nav a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href')));
  let waiting = false;

  function mark() {
    waiting = false;
    const atEnd = innerHeight + scrollY >= root.scrollHeight - 4;
    let active = atEnd ? links.length - 1 : -1;
    if (!atEnd) {
      sections.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= innerHeight * 0.4) active = i;
      });
    }
    links.forEach((a, i) => {
      if (i === active) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  addEventListener('scroll', () => {
    if (!waiting) { waiting = true; requestAnimationFrame(mark); }
  }, { passive: true });
  mark();
})();
