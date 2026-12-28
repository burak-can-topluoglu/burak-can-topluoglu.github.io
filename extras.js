(() => {
  const EMAIL = 'burak.can.topluoglu@outlook.com';

  const text = {
    en: {
      title: 'How an import works',
      steps: [
        ['Find the supplier', 'I contact raw material producers and look for alternative suppliers.'],
        ['Compare the offers', 'I weigh price, product specifications, quality and delivery terms together.'],
        ['Agree the contract and order', 'I settle quantity, price, delivery and payment terms, then place the order.'],
        ['Plan the payment', 'I prepare the banking documents and follow the payment process.'],
        ['Follow the shipment', 'I track loading and arrival dates.'],
        ['Check the documents', 'I check the invoice, packing list, bill of lading and health certificate.'],
        ['Follow the customs process', 'I track customs clearance and Ministry of Agriculture and Forestry rules.'],
        ['Delivery and storage', 'I coordinate transport to the warehouse and receipt of the goods.']
      ],
      copy: 'Copy my address', copied: 'Address copied'
    },
    tr: {
      title: 'Bir ithalat nasıl ilerler?',
      steps: [
        ['Tedarikçiyi bulmak', 'Hammadde üreticileriyle yazışıyor, alternatif tedarikçiler araştırıyorum.'],
        ['Teklifleri karşılaştırmak', 'Fiyatı, ürün spesifikasyonunu, kaliteyi ve teslim şeklini birlikte değerlendiriyorum.'],
        ['Sözleşme ve sipariş', 'Miktar, fiyat, teslim ve ödeme koşullarını netleştirip siparişi açıyorum.'],
        ['Ödemeyi planlamak', 'Banka belgelerini hazırlıyor, ödeme sürecini takip ediyorum.'],
        ['Sevkiyatı izlemek', 'Yükleme ve varış tarihlerini takip ediyorum.'],
        ['Belgeleri kontrol etmek', 'Fatura, çeki listesi, konşimento ve sağlık sertifikasını kontrol ediyorum.'],
        ['Gümrük sürecini izlemek', 'Gümrük işlemlerini ve Tarım ve Orman Bakanlığı kurallarını takip ediyorum.'],
        ['Teslim ve depolama', 'Malın depoya sevkini ve teslim alınmasını koordine ediyorum.']
      ],
      copy: 'Adresimi kopyala', copied: 'Adres kopyalandı'
    },
    fr: {
      title: 'Comment se déroule un import',
      steps: [
        ['Trouver le fournisseur', 'Je contacte les producteurs de matières premières et je cherche d’autres fournisseurs.'],
        ['Comparer les offres', 'J’évalue ensemble le prix, les spécifications, la qualité et les conditions de livraison.'],
        ['Contrat et commande', 'Je fixe la quantité, le prix, la livraison et le paiement, puis je passe la commande.'],
        ['Planifier le paiement', 'Je prépare les documents bancaires et je suis le paiement.'],
        ['Suivre l’expédition', 'Je suis les dates de chargement et d’arrivée.'],
        ['Vérifier les documents', 'Je vérifie la facture, la liste de colisage, le connaissement et le certificat sanitaire.'],
        ['Suivre la douane', 'Je suis le dédouanement et les règles du ministère turc de l’Agriculture et des Forêts.'],
        ['Livraison et stockage', 'Je coordonne le transport vers l’entrepôt et la réception des marchandises.']
      ],
      copy: 'Copier mon adresse', copied: 'Adresse copiée'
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
    .port {
      display: block; width: clamp(180px, 19vw, 250px); max-width: 100%; height: auto; margin-top: 24px;
      fill: none; stroke-linecap: round; stroke-linejoin: round;
    }
    .port .grey { stroke: var(--mist); stroke-width: 1.5; }
    .port .blue { stroke: var(--ice); stroke-width: 2.5; }
    .top nav a[aria-current] { color: var(--ice); }
    .contact .copy {
      padding: 0; border: 0; background: none; color: inherit; font: inherit;
      text-decoration: underline; text-underline-offset: .25em; cursor: pointer;
    }
    .contact .copy:hover { text-decoration-thickness: 2px; }
  </style>`);

  // İthalat adımları, Yetkinlikler bölümünün hemen altında. Çizim: gemi, liman vinci, kamyon ve depo
  const process = document.createElement('section');
  process.className = 'row';
  process.id = 'process';
  process.innerHTML = `
    <h2><span></span>
      <svg class="port" viewBox="0 0 200 72" aria-hidden="true">
        <g class="grey">
          <path d="M2 64q6-5 12 0t12 0 12 0 12 0 12 0 12 0"/>
          <path d="M20 34H34V44H20ZM34 34H48V44H34ZM20 24H34V34H20ZM58 44V28H66V44"/>
          <path d="M80 70V64H198"/>
          <path d="M88 64V16M100 64V16M88 40H100M36 16H112M94 4V16M94 4L40 16M94 4L110 16M45 16V22"/>
          <path d="M112 48H130V58H112ZM130 51H137L141 55V58H130"/>
          <circle cx="117" cy="61" r="3"/><circle cx="135" cy="61" r="3"/>
          <path d="M164 64V48H184V64M164 53H184M164 58H184"/>
        </g>
        <g class="blue">
          <path d="M6 44H72L65 58H14Z"/>
          <path d="M38 22H52V30H38Z"/>
          <path d="M152 64V38L174 26L196 38V64"/>
        </g>
      </svg>
    </h2>
    <ol class="steps">${'<li><h3></h3><p></p></li>'.repeat(text.en.steps.length)}</ol>`;
  document.getElementById('skills').after(process);

  // E-postayı kopyalama
  const contact = document.getElementById('contact');
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.className = 'copy';
  copy.setAttribute('aria-live', 'polite');
  contact.querySelector('.actions').append(copy);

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
      getSelection().selectAllChildren(contact.querySelector('.address'));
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
  }
  translate();
  new MutationObserver(translate).observe(root, { attributes: true, attributeFilter: ['lang'] });

  // Menüde bulunulan bölümü vurgulama. Menü sırası sayfadaki bölüm sırasıyla aynı olmalı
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
