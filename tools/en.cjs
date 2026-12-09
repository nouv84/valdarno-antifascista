// Traduzioni inglesi per le pagine generate da tools/genera.cjs (pagine en-*.html).
// Sono traduzioni fedeli dei testi italiani di site.js: se cambi un testo là, aggiorna anche qui.
// Le chiavi di STRAGI sono gli indici dell'array stragi di site.js; quelle di JT gli indici di JT.

const MESI = { gennaio: 'January', febbraio: 'February', marzo: 'March', aprile: 'April', maggio: 'May', giugno: 'June', luglio: 'July',
  agosto: 'August', settembre: 'September', ottobre: 'October', novembre: 'November', dicembre: 'December',
  gen: 'Jan', feb: 'Feb', mar: 'Mar', apr: 'Apr', mag: 'May', giu: 'Jun', lug: 'Jul', ago: 'Aug', set: 'Sep', ott: 'Oct', nov: 'Nov', dic: 'Dec' };
const data = s => String(s).replace(/ o (?=\d)/g, ' or ').replace(/\b(gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre|gen|feb|mar|apr|mag|giu|lug|ago|set|ott|nov|dic)\b/g, m => MESI[m]);

const STRAGI = {
  0: { nome: "Pian d'Albero", data: '20–21 June 1944', nota: '19 after capture, 9 in combat',
    testo: "On 19 June a patrol of the Sinigaglia Brigade captured a German car at San Martino Altoreggi. At dawn on the 20th the Germans, guided by civilians taken hostage, attacked the Cavicchi family's farmhouse, where almost a hundred partisans, nearly all unarmed, were sleeping. Many escaped; 21 were captured, and 3 got away while being transported. After a sham trial 18 were hanged at Sant'Andrea a Campiglia, among them Norberto Cavicchi (52) and his son Aronne (14). The grandfather, Giuseppe, aged 78, was also killed. The 19 civilians who had been seized were forced to watch. Unit: Fallschirm-Sanitätsabteilung 4 (4th Parachute Division).",
    diverg: 'Memorial plaques and commemorations record 39 victims, including names about which the Atlas is not certain (Carrese Enio, Mazzinghi Guido, Tucci Renato). The 1954 stele at Sant\'Andrea a Campiglia, dedicated to the hanged, also bears Vinicio Grint and Ferdinando Zocco, who according to the Atlas fell in combat. The marble plaque on the same memorial, dedicated to the dead of the 22nd bis Sinigaglia Brigade, adds three Soviet partisans and an unknown man marked «URSS». Renzo Pancino Maestri appears on neither.',
    fonti: 'Atlas of Nazi and Fascist Massacres in Italy, entry by M. Barucci and G. Mori. Inscriptions of the memorial at Sant\'Andrea a Campiglia: Pietre della Memoria record.' },
  1: { nome: 'San Pancrazio', data: '29 June 1944', nota: '55 civilians, 2 soldiers, 1 priest',
    testo: "At dawn Feldgendarmerie-Trupp 1000 of the «Hermann Göring» division, under Captain Heinz Barz, surrounded the village. In the afternoon, after a dispatch rider arrived from Civitella, the women and children were driven away and the men were taken to the cellar of the Pierangeli farm, where they were killed one at a time with a shot to the head. The parish priest, Don Giuseppe Torelli, offered his own life in exchange for those of his parishioners: he was killed too. Five men were deported; one survived by pretending to be dead. Some witnesses heard Italian spoken among the soldiers.",
    diverg: "Press reports: 71; ANED list: 60. The Atlas lists 58 names. The memorial in the farm cellar bears about 80 names, because it also remembers people killed elsewhere or on other days: Modesta Rossi and her son Gloriano, killed at Solaia on the same 29 June, and Don Modesto Gavilli, whom the Rose Garden memorial records under 11 July. The Rose Garden also gives 29 June for Pietro Brocci, aged 31. According to his niece Gabriella Panzieri he was killed in July near Ociano, dragged behind a German truck. Other differences are only in spelling (David and Davide, Temesvaro and Timisvaro, Angiolo and Angelo, Fulgerio and Fulgero).",
    fonti: 'Atlas of Nazi and Fascist Massacres, entry by M. Conti, G. Fulvetti, A. Losi; NS-Täter in Italien. Inscriptions of the memorial and the Rose Garden: Pietre della Memoria records. Gabriella Panzieri\'s account: S. Cerri Vestri, «1944: il fronte in Valdambra», 2011, pp. 99-101.' },
  2: { nome: 'Civitella, Cornia, San Pancrazio', data: '29 June 1944', nota: 'total for the day: 146 at Civitella, Cornia and Gebbia, 58 at San Pancrazio',
    testo: "Overall toll of the three massacres of 29 June, presented by the Germans as a «reprisal» for the killing of two soldiers in the Civitella social club on 18 June. The massacres may have been part of the anti-partisan operation «Seidenraupe» (22 June–8 July), to which a Wehrmacht document attributes 391 deaths; the link is not confirmed.",
    diverg: 'Atlas of Massacres and NS-Täter: 204; Region of Tuscany: 244; other press sources: 235.',
    fonti: 'Region of Tuscany; Il Post, 2024; NS-Täter in Italien.' },
  3: { nome: 'Castelnuovo dei Sabbioni', data: '4 July 1944', nota: '',
    testo: "At about 7 a.m. soldiers of the «Göring» division surrounded the mining village. About 50 men were lined up against the church wall and machine-gunned; then came the turn of a second group of about thirty. The parish priest, Don Ferrante Bagiardi, aged 48, asked to give them communion and offered his own life: he died with them, as did the seminarian Ivo Cristofani, aged 17. The bodies were covered with furniture and burned, and the houses were looted and set on fire. Two men who escaped became key witnesses.",
    diverg: 'Some sources: 73. The 1946 plaque on the martyrs\' chapel remembers 83 villagers and their priest killed on 4 and 11 July: the dead of Castelnuovo and Le Màtole together (74 and 10).',
    fonti: 'Atlas of Massacres; NS-Täter in Italien; Municipality of Cavriglia. 1946 plaque: Pietre della Memoria record.' },
  4: { nome: 'Meleto', data: '4 July 1944', nota: '',
    testo: "Between 6 and 6.45 a.m. the village, home to about 600 people including residents and evacuees, was surrounded. The men were gathered near the First World War memorial; the parish priest, Don Giovanni Fondelli, aged 59, gave them communion. Divided into four groups, they were taken to the farmyards of the Rossini, Pasquini, Benini and Melani farms and machine-gunned. The bodies were burned and the houses looted and partly set on fire. Some Italian soldiers were with the Germans.",
    diverg: "Another source gives 94. The 1999 monument of «Meleto vuole ricordare» lists 97 names, all of them in the list for the day, some spelled differently: Borgheresi Odon (Adon on the monument, Abdon on the shrine dedicated to him), Failli Orazio (Grazio), Pratellesi Pasquino (Pasqualino on the monument, Pasquale on the civilian victims' stone), Camici Giovacchino (Gioacchino), Casucci Giovan Battista (Cacuggi), Rossini Valentino (Valente on the stone).",
    fonti: 'Atlas of Massacres; «Meleto vuole ricordare»; F. Boni. Inscriptions of the Meleto memorials: Pietre della Memoria records.' },
  10: { nome: 'Massa dei Sabbioni and San Martino', data: '4 July 1944', nota: '2 + 4',
    testo: "At Massa dei Sabbioni, towards midday, the parish priest Don Ermete Morini, aged 35, and two young men were seized: one escaped during an Allied bombing raid, the other two were killed and burned. At San Martino in Pianfranzese about fourteen men were rounded up at dawn; four civilians, taken as hostages towards San Cipriano, were killed with bayonets at 11 a.m. and burned.",
    diverg: 'Municipal total: 173 according to the Atlas and the Municipality; 192 in official commemorations, which count all killings from 4 to 11 July.',
    fonti: 'Atlas of Massacres; NS-Täter in Italien.' },
  5: { nome: 'Le Màtole', data: '11 July 1944', nota: 'men aged between 21 and 48',
    testo: "A week after the massacres of 4 July, the «Vesuv» alarm company of the «Hermann Göring» division shot ten men at Le Màtole during a round-up. With them and the other killings of those days (the Allori mine, Poggio alle Valli, San Pancrazio di Cavriglia) the total reaches the 192 victims remembered by the Municipality.",
    diverg: 'None.',
    fonti: 'Atlas of Massacres; SIB report, WO 204/11477.' },
  6: { nome: 'San Giustino Valdarno and Ponte Orenaccio', data: '3–6 July 1944', nota: '7 on 3 July, 32 on 6 July',
    testo: "On 3 July partisans ambushed a German truck. An hour later armoured cars arrived: houses were set on fire and fifteen hostages were machine-gunned on the spot; seven died, eight survived by pretending to be dead. On 6 July, while the villagers were carrying the bodies to the cemetery, the Germans seized them together with other men who had been rounded up and shot them at the Ponte Orenaccio: 32 dead, the youngest aged 17. Units of the 15th Panzergrenadier Division, General Rodt, Major Wiegand, Captain Weber.",
    diverg: 'The description in the Atlas entry speaks of 26 bodies; the list of names counts 32. NS-Täter in Italien speaks of 42 people shot at San Giustino. The memorials do not fully match the Atlas list. The memorial stone at La Grotta, set up by Luigi Griselli\'s sons, and the 1945 plaque of the CLN and the municipality of Loro Ciuffenna both name Giuseppe Silvini ("Siluini" on the stone) among the dead of 3 July: he is missing from the list. In the «Partigiani d\'Italia» register the Tuscan commission records as «fallen» a Giuseppe Silvini born on 16 January 1879, without date or place of death: he is probably the same man, and would have been 65. Guido Castellucci, on the other hand, appears on neither. The Orenaccio monument has Achille Corduri and Ugo Pasqualini where the list has Achille Fabbri Bazzanti and Gaetano Pasqualini (the 1945 plaque has the latter two). Silvestro Persiani is on neither the monument nor the 1945 plaque.',
    fonti: 'Atlas of Massacres, entries by G. Fulvetti; WO 204/11484. Bonn: investigation closed in 1973 for lack of evidence; La Spezia 2004: case dismissed. Inscriptions on the La Grotta memorial stone, the Orenaccio monument and the 1945 plaque at Loro Ciuffenna: Pietre della Memoria records.' },
  7: { nome: 'Bucine and its hamlets', data: '7–11 July 1944', nota: 'civilians aged between 16 and 69',
    testo: "After two German soldiers died, a death blamed on partisans (the 1945 British report could not establish how they were killed), supply units of the «Göring» division rounded up the men: shootings at Campitello–Perelli Vignali (7 July), at Ristolli and Poggio del Fattore (9 July), and at Capannole (8 July). Three hostages were forced to dig their own grave. An anti-partisan squad led by a man named Hartens used one of the hostages, Ernesto Poggi, as a guide, then killed him at Ristolli; at San Leolino Dante Bernini was shot in public. The parish priest, Don Vincenzo Ughi, who tried to save the hostages, was detained.",
    diverg: 'The statements taken by British investigators in 1945 correct the Atlas entry on several points: Capannole on 8 July, not 11; Dante Bernini killed at San Leolino on 9 July; Pietro Romanelli died on 9 July; different ages for Plinio Romanelli and Lido Arrigucci.',
    fonti: 'Atlas of Massacres; 1945 SIB statements in A. Ensoli, U. Ragozzino, R. Adami, «Strage impunita, strage dimenticata», Consiglio regionale della Toscana, 2010.' },
  8: { nome: 'Loro Ciuffenna', data: '11–12 July 1944', nota: 'including the parish priest',
    testo: "During the round-up on the Pratomagno, German officers arrested five young men: four were hanged in the village square, the fifth was found at the Rocca. Four more men were killed in the village, among them a Sicilian soldier whose name remains unknown. The parish priest, Don Dante Ricci, was killed at Faeto.",
    diverg: "Sources disagree on where Don Ricci died. The partisan memorial at La Trappola, dated 12 July 1944, lists ten names: the seven young men of the list (with \"Margiacchi Giacinto\" instead of Giustino), the \"soldier from Trapani\", a \"Major Costantino Magris\" and an unknown man. Don Ricci is not on it. The 2014 panel at Faeto separates Faeto (11 July, one dead) from La Trappola (12 July, ten dead). Magris may be one of the two unknown men in the list, but none of the sources consulted confirms this: according to the Atlas notes he could not be traced in the Loro Ciuffenna death registers, and he has no record in the «Partigiani d'Italia» index.",
    fonti: 'Atlas of Massacres. Inscriptions on the La Trappola memorial and the Faeto panel: Pietre della Memoria records.' },
  9: { nome: 'Villa Il Focardo, Troghi', data: '3 August 1944', nota: 'three women',
    testo: "Robert Einstein, a Jew and cousin of the physicist Albert, had lived at Il Focardo since 1937 with his wife Cesarina Mazzetti and their daughters Luce and Anna Maria, who were Waldensians. At the end of July he went into hiding in the woods. On 3 August, the day Rignano was liberated, a retreating German unit occupied the villa, locked everyone in the rooms and searched for Robert; then they accused the three women of spying and killed them with machine-gun fire on the upper floor. The villa was set on fire. Their nieces Lorenza and Paola Mazzetti survived; Lorenza would tell the story of the massacre in the novel «Il cielo cade» (1961). Robert took his own life on the ruins on 13 July 1945.",
    diverg: 'Witnesses spoke of SS troops, but Carlo Gentile\'s research found no SS in the area. In 2005 the Zentrale Stelle in Ludwigsburg investigated officers of the 104th Panzergrenadier Regiment; in 2007 the files passed to the public prosecutor in Frankenthal.',
    fonti: 'Atlas of Nazi and Fascist Massacres.' },
};

const JT = {
  0: ["Pian d'Albero, 20–21 June 1944", 'Medical company of the 4th Parachute Division (Fallschirm-Sanitätsabteilung 4)', 'No proceedings are known to have been opened'],
  1: ['San Pancrazio, 29 June 1944', 'Feldgendarmerie-Trupp 1000 of the «Hermann Göring» division, Captain Heinz Barz; British records also name Lieutenants Karl Stolleisen and Johann Deußen', 'Schmalz acquitted in Rome in 1950; the file against persons unknown concerning Bucine was closed on 8 May 1996'],
  2: ['Civitella and Cornia, 29 June 1944', '«Hermann Göring» division', 'Only conviction: life sentence for Max Josef Milde (La Spezia 2006, Court of Cassation 2008); first compensation paid in 2024. Victims: 146 according to the Atlas, 186 according to the Region'],
  3: ['Cavriglia, 4–11 July 1944', 'Guard company of the LXXVI Panzer Corps, «Vesuv» alarm company, «Hermann Göring» pioneer battalion; Captain Heinz Barz', 'Groner investigated in 1999, already dead; Dortmund closed the case in 2012; civil suits under way in Florence'],
  4: ['San Giustino and Ponte Orenaccio, 3–6 July 1944', '15th Panzergrenadier Division: General Rodt, Major Ludwig Wiegand, Captain Weber', 'Bonn: investigation of a former battalion commander closed in 1973 for lack of evidence; dismissed in Italy (2002 according to the Chamber of Deputies inventory, 2004 according to the Atlas)'],
  5: ['Bucine, 7–11 July 1944', 'Supply units of the «Göring» division; a squad led by a man named Hartens', 'No convictions'],
  7: ['Villa Il Focardo, 3 August 1944', 'Officers of the 104th Panzergrenadier Regiment investigated in Germany; witnesses spoke of SS troops, not confirmed', 'Investigations in Ludwigsburg (2005) and Frankenthal (2007), no trial; in 2025 the Court of Florence rejected a claim for compensation by a great-niece'],
};

// per pagina: titolo, occhiello, descrizione breve
const PAGINE = {
  'strage-pian-dalbero': { titolo: "The Pian d'Albero massacre", k: 'Massacre · 20–21 June 1944',
    lead: "Figline e Incisa Valdarno, 20–21 June 1944. A German attack on the Cavicchi farmhouse, where partisans of the Sinigaglia Brigade were sleeping: 18 hanged at Sant'Andrea a Campiglia." },
  'strage-san-pancrazio': { titolo: 'The San Pancrazio massacre', k: 'Massacre · 29 June 1944',
    lead: 'Bucine, 29 June 1944. The men of the village were killed one by one in the cellar of the Pierangeli farm, on the same day as the massacres of Civitella and Cornia.' },
  'strage-cavriglia': { titolo: 'The Cavriglia massacre', k: 'Massacre · 4 July 1944',
    lead: 'Cavriglia, 4 July 1944. Castelnuovo dei Sabbioni, Meleto, Massa dei Sabbioni and San Martino: the men of the mining villages were rounded up and machine-gunned, their bodies burned.' },
  'strage-le-matole': { titolo: 'The Le Màtole massacre', k: 'Massacre · 11 July 1944',
    lead: 'Cavriglia, 11 July 1944. A week after the massacres of 4 July, ten men were shot at Le Màtole during a round-up.' },
  'strage-san-giustino-ponte-orenaccio': { titolo: 'The massacres of San Giustino and Ponte Orenaccio', k: 'Massacre · 3–6 July 1944',
    lead: 'Loro Ciuffenna, 3–6 July 1944. Hostages machine-gunned after a partisan ambush; three days later the men carrying the dead to the cemetery were shot at the Ponte Orenaccio.' },
  'strage-bucine-luglio-1944': { titolo: 'The Bucine massacres, 7–11 July 1944', k: 'Massacre · 7–11 July 1944',
    lead: 'Bucine, 7–11 July 1944. Round-ups and shootings at Campitello, Ristolli, Poggio del Fattore and Capannole after two German soldiers were killed.' },
  'strage-loro-ciuffenna-luglio-1944': { titolo: 'The killings at Loro Ciuffenna, 11–12 July 1944', k: 'Massacre · 11–12 July 1944',
    lead: 'Loro Ciuffenna, 11–12 July 1944. During the round-up on the Pratomagno, four young men were hanged in the village square; the parish priest was killed at Faeto.' },
  'strage-villa-il-focardo': { titolo: 'The Villa Il Focardo massacre', k: 'Massacre · 3 August 1944',
    lead: "Rignano sull'Arno, 3 August 1944. The wife and daughters of Robert Einstein, Albert Einstein's cousin, were killed by German soldiers on the day the village was liberated." },
};

// note dei Comuni (COMUNI[].nota in genera.cjs)
const NOTE_COMUNI = {
  'laterina-pergine-valdarno': 'The municipality was created in 2018 by merging Laterina and Pergine Valdarno: historical sources mention them separately.',
};

module.exports = { STRAGI, JT, PAGINE, NOTE_COMUNI, data };
