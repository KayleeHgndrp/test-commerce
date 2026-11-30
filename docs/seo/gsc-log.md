# Search Console-log

| Week | Vertoningen | Klikken | Opvallend | Aangepast |
|---|---|---|---|---|
| 2026-11-02 | 0 | 0 | Toegang tot Search Console werkt, maar nog geen vertoningen (site sinds 30 okt live, data loopt tot 31 okt). | Geen titel/meta-wijzigingen. Oudste artikel (anxious-attachment-texting) in 32 talen uitgebreid: 3 voorbeelden, sectie over piekeren met link naar overthinking-signs, sectie over wat de uitslag wel en niet zegt, extra FAQ, `updated` gezet. |
| 2026-11-09 | 3.186 (3 t/m 7 nov) | 53 | Eerste echte week: van 50 vertoningen op 3 nov naar ruim 800 per dag. Meeste vertoningen uit Denemarken (528), Zweden (283), Tsjechië (191), Duitsland (153) en Finland (135), maar daar staan we vaak op positie 35 tot 60. Klikken komen uit landen waar we hoog staan: Slowakije (8 klikken, positie 6,7), Bulgarije, Tsjechië, Servië, Letland en Kroatië (positie 7 tot 11). Testpagina's halen het meeste verkeer, de blog nog weinig. Zowel www als zonder www staat in de resultaten. | Titels van 7 testpagina's en 5 onderwerpen in de wachtrij waren vanochtend al aangepast (PR #17). Artikel over de vier hechtingsstijlen (meeste vertoningen op positie 5 tot 20) in 32 talen bijgewerkt: nieuwe sectie over vriendschap en werk met links naar de artikelen over afwijzingsgevoeligheid en nee zeggen, extra FAQ, nieuwe meta, `updated` gezet. `npm run gsc` accepteert nu meerdere dimensies (bijv. `query,page`). |
| 2026-11-16 | 800 (7 dagen, data t/m 14 nov); 6.564 in 28 dagen | 10 (7 dagen); 88 in 28 dagen | **Vertoningen ingestort sinds 12 nov**: 650 tot 940 per dag op 5 t/m 11 nov, daarna 13, 10, 5 per dag en gemiddelde positie van ~37 naar ~75. Waarschijnlijke oorzaak: canonical, hreflang en sitemap wezen naar het adres zonder www, dat doorstuurt naar www (URL-inspectie: "Crawled, currently not indexed" en "Page with redirect"). Studio heeft NEXT_PUBLIC_SITE_URL op 16 nov op www gezet; herstel controleren via URL-inspectie op 18 nov. Landen 28 dagen: meeste vertoningen DK (1.032), NL (760), SE (637), BE (400), CZ (356), FI (326); klikken vooral SK (10), CZ en BG (6), US (5). Talen die groeien op positie onder 12: CS, SK, BG, HR, SR, LV, MK. Blog: attachment-styles-explained (CS/SK pos 4 tot 7) en overthinking-signs (DA "overtænkning symptomer" pos 25) halen de meeste vertoningen. | Bipolar-testpagina HR, SR en ET: titel en meta op de echte zoekvraag ("bipolarni poremećaj test" HR pos 9, 28 vertoningen, 0 klikken). CS was op 9 nov al aangepast. Artikel overthinking-signs in 32 talen bijgewerkt: nieuwe subkop over lichamelijke klachten, alinea met links naar de nieuwe angsttest en de artikelen over afwijzingsgevoeligheid en nee zeggen, extra FAQ over klachten, nieuwe seoTitle/meta met "symptomen", `updated` gezet. ADHD en autisme bij volwassenen bovenaan de wachtrij. Geen audit (volgende 11 dec). |
| 2026-11-23 | 18 (7 dagen, data t/m 21 nov); 1.929 in 28 dagen (bijna alles vóór 12 nov) | 0 (7 dagen); 89 in 28 dagen | **Nog geen herstel.** Vertoningen per dag sinds 12 nov: 13, 10, 5, 3, 2, 3, 2, 2, 3, 1 (doel om een taal terug te zetten: 2 weken boven 100 per dag, nog lang niet). Zoekvragen van de afgelopen week zijn losse vertoningen op positie 60 tot 96, vooral Duits (burnout test) en Roemeens (bipolar), dus talen die niet meer in de index horen. Geen taal groeit. 28 dagen per land: CZ 356, FI 326, DE 322, RO 178, SK 170, BG 147. Grootste kansen van vóór de val: cs/bipolar 82 vertoningen op pos 9 met 0 klikken, fi/disc ("disc persoonallisuustesti" pos 9, 0 klikken), fi/adhd (pos 17 tot 22), sv/disc ("disc test gratis" pos 10). | seoTitle/seoDescription herschreven voor cs/bipolar, fi/disc, fi/adhd en sv/disc (CTR 0%, op de echte zoekvraag, kleuren bij DISC). Artikel anxious-attachment-texting in de 7 focustalen bijgewerkt: nieuwe sectie met voorbeeldberichten (wat stuur je in plaats van "??"), alinea met links naar afwijzingsgevoeligheid en de vier hechtingsstijlen, 2 extra FAQ (dubbel appen, verschil met afwijzingsgevoeligheid), nieuwe seoTitle/meta, `updated` gezet. Chronotype en imposter hoger in de wachtrij. Geen audit (volgende 11 dec). |
| 2026-11-30 | 0,3 per dag (7 dagen met data, 23 t/m 29 nov: 1, 0, 0, 1, 0, 0, 0 = 2 vertoningen); 1.893 in 28 dagen (bijna alles vóór 12 nov) | 0 (7 dagen) | **Nog geen herstel.** Zoekvragen van de afgelopen 7 dagen: geen enkele rij. Herstelcheck (URL-inspectie, 23 pagina's: top 10 tests in en en nl plus de 3 artikelen met de meeste vertoningen ooit, sk en cs hechtingsstijlen en sk overthinking): 4 van de 23 geindexeerd (nl/disc, nl/big-five, nl/bpd, nl/character-strengths), alle vier voor het laatst gecrawld vóór de val (3 t/m 11 nov). Na de www-fix van 16 nov zijn 7 pagina's opnieuw gecrawld (nieuwste: en/character-strengths 24 nov, en/16-types 23 nov, nl/personality, en/personality, nl/16-types en nl/bipolar 21 nov, nl/adhd 18 nov) en die staan alle 7 op "Crawled, currently not indexed". Google crawlt dus wel, maar neemt de pagina's niet op: dat past bij een kwaliteitsoordeel, niet bij een technisch probleem. en/disc, en/big-five en en/adhd staan nog op "Alternate page with proper canonical tag" van een crawl vóór de www-fix. Details per pagina hieronder. | Geen titel/meta-wijzigingen: in de focustalen heeft geen pagina met een positie onder 30 een CTR-probleem dat niet al op 18, 23 of 25 nov is aangepakt; de rest staat op positie 36 tot 90, daar ligt het niet aan de titel. Geen nieuwe zoekvragen voor topics.md (geen data). Geen audit (volgende 11 dec). |

## Testpagina's (woensdag)

| Datum | Test | Wat |
|---|---|---|
| 2026-11-18 | disc | Eerste van de top 10: eigen `guide` (uitleg "zo lees je je DISC-profiel", ca. 400 tot 500 woorden) en 5 eigen FAQ-vragen in en, nl, da, sv, cs, sk, fi. Gekozen omdat disc in de focustalen de meeste vertoningen heeft (620 in 28 dagen, vooral DA). Zoekvragen gaan veel over kleuren ("rød gul grøn blå", "4 kleuren persoonlijkheidstest", "omringd door idioten test"), daarom de kleuren in uitleg en FAQ, en seoTitle/meta voor NL en DA daarop aangepast. Volgende: personality (515 vertoningen). |
| 2026-11-25 | personality | Tweede van de top 10: eigen `guide` ("zo lees je de uitslag", ca. 420 tot 530 woorden met voorbeelden van combinaties, wat lage scores betekenen, praktische stappen en een eerlijke alinea over wat de test wel en niet zegt) en 4 FAQ-vragen in en, nl, da, sv, cs, sk, fi. Gekozen omdat personality in de focustalen de meeste vertoningen heeft (801 in 90 dagen, vooral NL "persoonlijkheidstest", "big five persoonlijkheidstest gratis", DA "personlighedstest", SV "personlighetstest gratis"). seoTitle, seoDescription en intro in alle 7 talen op die zoekvragen (gratis, Big Five, 5 minuten, zonder account; CS/SK met Velká pětka/Veľká päťka). FAQ eerlijk over wat gratis is (sterkste eigenschap direct, volledig rapport betaald) en over wetenschappelijke onderbouwing (NL zoekt op "wetenschappelijk gevalideerd"), DA-FAQ over kleurentests (zoekvraag "rød gul grøn blå"). Links naar de test toegevoegd in het DISC-artikel en het artikel over nee zeggen, in alle 7 talen. Volgende: adhd. |

## Artikelupdates (maandag)

| Datum | Artikel | Wat |
|---|---|---|
| 2026-11-30 | people-pleaser-saying-no (nee zeggen zonder schuldgevoel) | Gekozen omdat het van de artikelen die niet in de afgelopen 4 weken zijn bijgewerkt de meeste vertoningen had voor de val (4 t/m 11 nov: DA 10 op positie 9, FI 3, CS en SK 1); in de laatste 28 dagen geen bloggegevens van betekenis. In de 7 focustalen: tweede alinea (inhoudsopgave, opvulling) vervangen door een direct bruikbaar voorbeeld van een kort nee; vierde situatie toegevoegd (partner die al een weekend heeft gepland), kop nu "vier momenten"; nieuwe alinea in de relatiesectie met link naar het artikel over afwijzingsgevoeligheid; metaDescription noemt vier situaties (alle onder 155 tekens); `updated` gezet. Volgende maandag niet opnieuw dit artikel, anxious-attachment-texting, overthinking of attachment-styles-explained kiezen. |

## Herstelcheck (URL-inspectie, maandag)

Vaste set: top 10 tests in en en nl, plus de 3 artikelen met de meeste vertoningen ooit (sk/blog/typy-citovej-vazby-u-dospelych, cs/blog/typy-citove-vazby-u-dospelych, sk/blog/prilis-premyslam-znaky-ako-prestat). Volgende week vergelijken met deze tabel.

| Pagina | 2026-11-30 status | Laatste crawl |
|---|---|---|
| en/disc | Alternate page with proper canonical tag | 3 nov |
| nl/disc | Geindexeerd | 9 nov |
| en/personality | Crawled, not indexed | 21 nov |
| nl/personality | Crawled, not indexed | 21 nov |
| en/16-types | Crawled, not indexed | 23 nov |
| nl/16-types | Crawled, not indexed | 21 nov |
| en/adhd | Alternate page with proper canonical tag | 11 nov |
| nl/adhd | Crawled, not indexed | 18 nov |
| en/big-five | Alternate page with proper canonical tag | 12 nov |
| nl/big-five | Geindexeerd | 3 nov |
| en/bpd | Crawled, not indexed | 9 nov |
| nl/bpd | Geindexeerd | 11 nov |
| en/bipolar | Crawled, not indexed | 13 nov |
| nl/bipolar | Crawled, not indexed | 21 nov |
| en/character-strengths | Crawled, not indexed | 24 nov |
| nl/character-strengths | Geindexeerd | 11 nov |
| en/autism | Crawled, not indexed | 15 nov |
| nl/autism | Crawled, not indexed | 3 nov |
| en/trauma | Crawled, not indexed | 3 nov |
| nl/trauma | Crawled, not indexed | 11 nov |
| sk/blog hechtingsstijlen | Crawled, not indexed | 4 nov |
| cs/blog hechtingsstijlen | Crawled, not indexed | 11 nov |
| sk/blog overthinking | Crawled, not indexed | 3 nov |
