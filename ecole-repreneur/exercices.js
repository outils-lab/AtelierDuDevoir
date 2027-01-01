/* École du repreneur : correction automatique des exercices « À toi »
   Une ligne par chose attendue : [question d'aide, ce qu'on cherche]
   Ce qu'on cherche : un nombre, une liste de nombres possibles, une expression (texte sans accents, en minuscules),
   ou {de:[…], min:n} : au moins n idées de la liste, avec des points partiels. */
window.EXOS = {
e1:[["À quelle date l'argent rentre-t-il ?",/2[345] juin|fin juin/],["Qu'est-ce que le patron pouvait faire plus tôt ?",/factur.*(20 avril|plus tot|tout de suite|immediat|le jour|des (la|que)|direct|rapid|avant|aussitot|apres la pose|fin de (la )?pose|fin du chantier)|(20 avril|plus tot|tout de suite|immediat|des (la|que)|direct|rapid|aussitot).*factur/]],
e2:[["Combien peux-tu perdre, en euros ?",[40000,55000]]],
e3:[["Qui pour la sanction contestée ?",/avocat|juriste|conseil juridique|syndicat/],["Qui, ou quoi, pour le client qui ne paie pas ?",/commissaire|huissier|mise en demeure|relanc|injonction|recouvrement|(client|impaye|18 ?000)[^.]*avocat/],["Qui pour la plieuse ?",/banqu|comptable|credit|leasing/]],
m1:[["Quel poids, en kilos ?",188.4],["Quel prix, en euros ?",301.4]],
m2:[["Le TIG est-il utile sur une pièce peinte ?",/pourquoi|utile|necessaire|interet|peint|thermolaq|se voi|visible|\bmag\b|semi/],["Qu'est-ce que ça change pour le devis ?",/temps|heure|long|duree|cout|cher|prix|devis|rentab/]],
m3:[["Trois points à vérifier : les as-tu tous ?",{min:3,de:[/event|trou|perc|ecoul/,/dimension|taille|longueur|bain|gabarit|poids|rentre|demont/,/filet|taraud|vis|boulon/,/delai|date|retour|planning/,/soudure|nettoy|degraiss|laitier|peinture|graisse/,/plan|cote|epaisseur|nuance|controle/]}]],
m4:[["Qu'est-ce qu'une mezzanine de stockage doit supporter ?",/porteu|charge|poids|kilo|\bkg\b|resist|supporte/],["Qui calcule ?",/bureau d.?etude|calcul|ingenieur/],["Quelle norme ou certification ?",/1090|certif|norme|marquage/],["Es-tu couvert ?",/assur|decennale|couvert/]],
c1:[["Le document où tu as passé l'achat ?",/commande/],["Le document reçu avec la marchandise ?",/livraison|reception|\bbl\b/],["Le document à payer ?",/factur/]],
c2:[["Que fait le compte banque ?",/debit\w*[^.,;\n]{0,25}(512|banque)|(512|banque)\W{0,3}(\w+ ){0,2}?(au|en|est) ?debit/],["Que fait le compte client ?",/credit\w*[^.,;\n]{0,25}(411|client)|(411|client)s?\W{0,3}(\w+ ){0,2}?(au|en|est) ?credit/],["Quel montant ?",3000]],
c3:[["Combien de TVA ?",60],["Combien dois-tu au fournisseur ?",360],["De quel côté va le fournisseur ?",/credit\w*[^.;\n]{0,25}(401|fournisseur)|(401|fournisseur)s?\W{0,3}(\w+ ){0,2}?(au|en|est) ?credit/],["De quel côté vont l'achat et la TVA ?",/debit/]],
c4:[["Quel montant sur la facture ?",{n:20000,sauf:24000}],["Et la TVA, pourquoi ?",/auto ?-?liquid|sans tva|pas de tva|pas la tva|hors tax|donneur d.?ordre/]],
c5:[["Y a-t-il un problème, oui ou non ?",/\bnon\b|aucun|pas de probleme|normal|explique|coherent|correspond|tout va bien|c.?est bon|pas d.?erreur/],["Qu'est-ce qui explique l'écart ?",/cheque|2 ?800|42 ?300|encaiss/]],
c6:[["Quelle charge, en euros, pour 6 mois ?",3600]],
c7:[["L'EBE en euros ?",60000],["L'EBE en pourcentage des ventes ?",6.67]],
c8:[["Tu y vas ou pas ?",/\bnon\b|alerte|mefi|pruden|evit|danger|risqu|fragil|mauvais|laisse|passe|n.?achete|fuir|fuis|pas acheter|rouge/],["Que t'apprend la dette Urssaf ?",/urssaf|cotisation|sociale/],["Que penses-tu des capitaux propres et des emprunts ?",/capitaux|fonds propre|en propre|endett|emprunt|dette/]],
c9:[["Le résultat du mois ?",4500],["La TVA à payer ?",2500],["La variation de la banque ?",7200]],
d1:[["Le nouveau coût d'une heure ?",89.8]],
d2:[["Le prix de vente ?",2500]],
d3:[["Quel document fais-tu ?",/devis|avenant|complement/],["À quel moment, et sous quelle forme ?",/sign|avant|ecrit|mail|accord/]],
d4:[["Combien d'euros perdus ?",2805]],
t1:[["Sans acompte, combien avances-tu ?",48000],["Avec 30 % d'acompte ?",30000]],
t2:[["Combien en fin de février ?",23000],["Et en mars, que se passe-t-il ?",/mars.*(21|recup|remont|meme|revien|rattrap|retabl|compens|equilib|rentre|positi)|temporaire|decal|provisoire|rattrap/]],
t3:[["Quel est ton premier geste ?",/appel|telephon|contact|rencontr|vais le voir|aller le voir|passe le voir/],["Que cherches-tu à savoir ?",/raison|pourquoi|cause|probleme|litige|compren|qu.?est.?ce qui|se passe/],["Quelle solution, et quelle limite poses-tu ?",/echeanc|echelon|plusieurs fois|etal|plan de|acompte|mise en demeure|stop|arret|suspen|bloqu|delai/]],
t4:[["Combien de ventes en plus ?",18950]],
v1:[["Comment faire baisser sa part sans le perdre ?",/autre|nouveau|diversif|developp|prospect|industriel|architecte|grandir/],["Que fais-tu avec lui sur les prix ou le volume ?",/prix|marge|negoci|rentab|refus|selection|reduir|limit|tarif|garde/]],
v2:[["Donnes-tu un ordre de prix ?",/entre|fourchette|a partir de|environ|depend|selon|en moyenne|ordre de|euros|€/],["Quelles questions poses-tu pour comprendre le besoin ?",/\?|balcon|escalier|besoin|dimension|longueur|enfant|projet|savoir|question/]],
v3:[["Combien te reste-t-il avec 10 % de remise ?",200],["Que proposes-tu à la place ?",/finition|simpl|option|contrepartie|acompte|version|\bpose\b|si vous|delai|enlev|retir|echange|standard|quantite|moins de/]],
v4:[["Ton taux de transformation ?",30],["Un point de plus rapporte combien ?",[1000,12000]]],
v5:[["Qui contactes-tu, et comment ?",/appel|contact|telephon|rencontr|service|rendez|mail|visite|present|voir|mairie/],["Que leur laisses-tu ?",/dossier|reference|photo|devis|plaquette|assurance|offre|proposition|realisation|chiffr/]],
k1:[["Qui es-tu et que fais-tu là ?",/bonjour|m.?appelle|reprend|rachet|repreneur|nouveau/],["Comment rassures-tu sur leur situation ?",/contrat|salaire|emploi|anciennete|rien ne change|changent? pas|ne change|garde|poste|rassur/],["Quelle place leur donnes-tu ?",/ecout|besoin de vous|chacun|rencontr|discut|parler|echang|avis|compte sur vous|ensemble|entretien/]],
k2:[["Reconnais-tu le problème ?",/raison|desol|excus|reconnai|regrett|effectivement|retard|comprend/],["Qu'est-ce qui a changé depuis ?",/preven|informer|desormais|depuis|mis en place|amelior|change|avert|maintenant/],["Quelle suite pour ce client ?",/appel|contact|rappel|telephon|joindre|rencontr|passer|geste/]],
k3:[["Par quel moyen gardes-tu une trace ?",/mail|ecri|courrier|sms|message|courriel/],["Qu'est-ce que tu y mets ?",/confirm|\b12\b|date|report|a (votre|sa) demande/]],
p1:[["Quel poste bloque ?",/etude|dessin|metreur|bureau/],["Comment le soulages-tu ?",/sous.?trait|externalis|plans? types?|embauch|recrut|form|aide|standard|soulag|interim|renfor|12 ?h/]],
p2:[["Combien en euros ?",529.2]],
p3:[["Lequel choisis-tu ?",/\bb\b|deuxieme|second/],["Quel total pour chacun ?",{min:2,de:[1306,1280]}]],
p4:[["À partir de combien de jours ?",31.1]],
r1:[["Que fais-tu avant de parler d'argent ?",/parl|discut|ecout|pourquoi|entretien|raison|demand|echang|rencontr|compren/],["Que compares-tu, ou que proposes-tu ?",/cout|remplac|augment|align|contre.?offre|prime|salaire|negoci|propos|3 ?300|2 ?500/]],
r2:[["Quel seuil ?",/\b11\b|onze/],["Qu'est-ce qu'il déclenche ?",/\bcse\b|comite|election|representant|delegue/]],
r3:[["Le fait : est-il précis et daté ?",{min:2,de:[/masque|protection|\bepi\b/,/matin|hier|aujourd|lundi|mardi|mercredi|jeudi|vendredi|semaine|fois|ce jour/]}],["L'effet : pourquoi est-ce grave ?",/cancer|sante|danger|fumee|risque|malad|poumon|exemple|jeune|responsab|equipe/]],
r4:[["Jusqu'à quand peux-tu agir ?",/3 mai|2 mois|deux mois|debut mai/],["Que fais-tu en premier ?",/preuve|avocat|convoc|mise a pied|entretien|temoi|enquet|juriste|plainte/]],
s1:[["Cinq vérifications : les as-tu toutes ?",{min:5,de:[/document unique|\bduerp?\b|\bdu\b/,/periodi|controle|levage|pont|extinct|incendie/,/habilit|caces|formation|autorisation|permis/,/fume|ventil|aspir|captage/,/machine|carter|arret d.?urgence|conform/,/\bepi\b|equipement|casque|gant|masque|lunette/,/accident|registre|secour/,/hauteur|echafaud|nacelle/,/chimi|produit|gaz|bouteille|circulation|rangement/,/electri/]}]],
s2:[["Combien gagnes-tu ?",9000],["Combien de ventes pour gagner autant ?",163600]],
j1:[["Comment le forces-tu à réceptionner ?",/recommand|convoc|courrier|ecrit|lettre|proces.?verbal|\bpv\b/],["Que fais-tu du fait qu'il utilise l'escalier ?",/tacite|utilis|constat|usage|photo|preuve/],["Et s'il ne paie toujours pas ?",/mise en demeure|avocat|mediat|tribunal|injonction|huissier|commissaire/]],
j2:[["Qu'est-ce qui continue à sortir de la banque ?",/frais|charge|salaire|loyer|depens|255/],["Comment ça finit probablement ?",/faillite|liquid|depot|plus de (vente|revenu|chiffre|rentree|tresorerie)|aucun|ferm|releve|tresorerie|pas de (vente|revenu|rentree|chiffre)|coul|cess|mort/]],
j3:[["L'impôt total ?",20750]],
g1:[["Quel taux ?",71.9],["Qu'est-ce que ça peut vouloir dire ?",/carnet|manque|pas assez|attente|repris|seuil|\b80\b|trop|faible|not(e|ees)|productiv|occup|sous|perdu|inefficac/]],
g2:[["Une première décision lourde ?",/\bbail\b/],["Une deuxième ?",/embauch|commercial|recrut/],["Pourquoi ces deux-là ?",/cher|cout|engag|defaire|irrevers|revenir|longtemps|long terme|difficile|lourd|risque|consequence|important/]],
i1:[["Quelle marge donne vraiment 3 750 € ?",20],["Quel est le bon prix ?",4000]],
i2:[["Au moins quatre garde-fous ?",{min:4,de:[/montant|plafond|maximum|limite/,/liste|standard|simple|type d.?ouvrage/,/marge/,/porteu|structure|sur.?mesure|securite/,/copie|trace|archiv/,/controle|hasard|echantillon|verif|relecture|sur 10/,/client connu|client fidele|deja client/,/grille|ecart|10 ?%|30 devis/]}]],
x1:[["Cinq critères sur des sujets différents ?",{min:5,de:[/salari|taille|effectif|personne/,/lieu|\bkm\b|minute|distance|route|secteur|loiret|orleans|gien|proche|autour|zone|heure/,/benefic|rentab|\bebe\b|resultat|sain|chiffre/,/prix|apport|budget|euro|€/,/metier|metall|bois|production|fabric|activite|produi/,/equipe|chef|competen/,/cedant|accompagn|retraite/,/client|carnet|marche/,/machine|materiel|locaux|batiment|\bbail\b/]}],["Tes interdits ?",/interdi|jamais|pas de|refus|aucun|\bsans\b|je ne veux/]],
x2:[["As-tu au moins six types de contacts différents ?",{min:6,de:[/banqu/,/comptable/,/notaire/,/avocat/,/fournisseur|acier|negoce/,/galva|laqu|sous.?trait/,/\bcci\b|\bcma\b|chambre/,/\bcra\b|reseau|initiative|bpi/,/patron|dirigeant|entrepreneur|chef d.?entreprise/,/ami|famille|collegue|voisin|connaissance/,/assur/,/maire|mairie|elu|agence|cabinet/]}]],
x3:[["L'EBE retraité ?",75000]],
x4:[["Le prix des parts ?",240000]],
x5:[["Le ratio ?",1.457],["La banque est-elle rassurée ?",/\boui\b|rassur|confort|suffis|superieur|au.?dessus|1[.,]3|\bbon\b|d.?accord/]],
x6:[["Les informations clés y sont-elles toutes ?",{min:6,de:[/reprend|rachat|rachet|repris|acqu/,/salari|equipe|personne/,/situe|loiret|orleans|gien|secteur|region|basee?|implant/,/prix|vente|chiffre/,/apport/,/benefic|rentab|\bebe\b|couvr|carnet|client|solide/,/sollicit|demande|emprunt|financ|\bpret\b/,/cedant|accompagn|retraite|dirigeant/]}]],
x7:[["Trois options différentes ?",{min:3,de:[/baiss|prix|moins cher|reduc|remise/,/sequestre|bloqu|caution|consign|retenue|credit vendeur|retarde/,/\bfonds\b|actif/,/renonc|refus|abandon|\barret|laisse|je pars|passe mon chemin|n.?achete/,/audit|verifi|expert|controle|diligence/]}]],
x8:[["Montres-tu que tu l'as entendu ?",/compren|entend|je sais|ecout|d.?accord|normal/],["Expliques-tu à quoi ça sert ?",/devis|savoir|rentab|prix|marge|juste|gagn|cout|perd/],["Proposes-tu un essai simple, avec lui ?",/aide|simple|ensemble|essa|test|facil|semaine|propos|montr|appli|telephone/]]
};
{
const norme = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u00a0\u202f]/g, ' ');
const nombres = t => { const r = []; for (const m of t.matchAll(/\d{1,3}(?:[ .]\d{3})+(?:,\d+)?(?!\d)|\d+(?:[.,]\d+)?/g)) {
  const k = /^ ?k(€|\b| ?euro)/.test(t.slice(m.index + m[0].length)) ? 1000 : 1, x = m[0];
  r.push(parseFloat(x.replace(/[ .](?=\d{3})/g, '').replace(',', '.')) * k, parseFloat(x.replace(/ /g, '').replace(',', '.')) * k); } return r; };
const a = (v, n) => n.some(x => Math.abs(x - v) <= Math.max(v * .025, .02));
/* rend la part trouvée, entre 0 et 1 */
const cherche = (c, t, n) => typeof c === 'number' ? +a(c, n) : c instanceof RegExp ? +new RegExp(c.source, 's').test(t) : Array.isArray(c) ? +c.some(v => a(v, n)) : c.de ? Math.min(1, c.de.filter(x => cherche(x, t, n)).length / c.min) : +(a(c.n, n) && !a(c.sauf, n));
/* recopier l'énoncé ne rapporte rien : ses phrases sont retirées avant la correction */
const sansEnonce = (id, t) => { const l = (window.COURS || []).flatMap(m => m.l).find(x => x.id === id); if (l) norme(l.ex[0]).split(/[.?!]\s/).map(x => x.replace(/[.?!]$/, '').trim()).filter(x => x.length > 15).forEach(x => { t = t.split(x).join(' '); }); return t; };
window.corrigerExo = (id, texte) => { const t = sansEnonce(id, norme(texte)), n = nombres(t), d = window.EXOS[id].map(([h, c]) => ({h, v: cherche(c, t, n)})); return {d, r: d.reduce((s, x) => s + x.v, 0) / d.length}; };
}
