/* École du repreneur : matériel d'évaluation
   CLES  : 3 points à retrouver quand on explique la leçon avec ses mots
   CALCULS : exercices à chiffres variables, avec diagnostic des erreurs classiques
   CAS   : mises en situation, une par bloc, avec une grille de correction */
window.CLES = {
e1:["Le bénéfice se décide au devis","L'entreprise avance matière et salaires avant d'être payée","Facturer le jour même fait rentrer l'argent plus tôt"],
e2:["La société est une personne à part, son argent n'est pas le mien","La caution personnelle fait tomber la protection","Gérant ou président : protection sociale différente, pas de chômage"],
e3:["Chaque conseil a son domaine","J'arrive avec une question précise et des chiffres","La décision reste la mienne"],
m1:["Acier, inox, alu : prix, soudage et corrosion différents","7,85 kg par m² et par mm d'acier","On ne mélange pas atelier acier et atelier inox"],
m2:["MAG pour l'acier en atelier, TIG pour l'inox fin, électrode sur chantier","Les défauts : pénétration, porosités, caniveau","Une qualification vaut pour un domaine précis et un temps limité"],
m3:["Vérifier l'indice du plan avant de lancer","Trous d'évent avant galvanisation","La finition sous-traitée fixe souvent la date de pose"],
m4:["Garde-corps : norme révisée, seule valable depuis janvier 2026","EN 1090 : uniquement le porteur","Si quelqu'un peut tomber, note de calcul"],
c1:["Pas d'écriture sans pièce","Contrôle à trois : commande, livraison, facture","Pièces gardées 10 ans, facture électronique à émettre dès septembre 2027"],
c2:["Chaque opération s'écrit deux fois, débit = crédit","Classes 1 à 5 : bilan ; 6 et 7 : résultat","L'argent qui entre : débit de la banque"],
c3:["La charge compte à la facture, pas au paiement","La TVA va dans un compte à part","Le coût d'un salarié = brut + cotisations patronales"],
c4:["TVA à payer = collectée − déductible","Sous-traitance de bâtiment : autoliquidation, facture sans TVA","L'argent de la TVA n'est pas à moi"],
c5:["Rapprocher la banque chaque mois","La balance âgée donne les impayés par retard","Un changement de RIB se vérifie au téléphone"],
c6:["L'amortissement étale le coût sur la durée d'usage","Les en-cours peuvent embellir un résultat","On rattache chaque charge à la bonne année"],
c7:["L'EBE est ce que dégage le métier","On compare matière et salaires au chiffre d'affaires","La tendance sur 3 ans compte plus que le montant"],
c8:["Le bilan est une photo : possède / financé par","Capitaux propres : la solidité","BFR = stocks et clients − fournisseurs et dettes courantes"],
c9:["Un acompte n'est pas une vente","Bénéfice et banque évoluent séparément","Je sais enchaîner résultat, TVA et trésorerie"],
d1:["Heures vendables, pas heures payées","Coût horaire = tous les frais hors matière ÷ heures vendables","Moins d'heures vendues, heure plus chère"],
d2:["Prix = matière + sous-traitance + heures + frais + marge et aléas","Marge sur le prix : on divise, on ne multiplie pas","La pose et les trajets sont les oublis classiques"],
d3:["Le devis signé est un contrat","Écrire ce qui n'est pas compris","Toute modification se signe avant"],
d4:["Noter les heures par chantier","Un écart répété corrige la grille de temps","C'est pour juger les devis, pas les gens"],
t1:["Une boîte rentable peut manquer d'argent","La croissance augmente le BFR","Acomptes, facturation rapide, relances"],
t2:["En TTC, à la date réelle du paiement","Mis à jour chaque semaine","Un trou vu tôt se règle"],
t3:["30 jours par défaut, 60 maximum","À 10 jours de retard, j'appelle","Réclamer la retenue de garantie au bout d'un an"],
t4:["Seuil = frais fixes ÷ taux de marge sur coûts variables","La durée du financement suit la durée du bien","On n'achète pas une machine avec le découvert"],
v1:["Un client au-dessus de 25 à 30 % est un danger","Trier par marge et délai, pas par taille","Les industriels achètent aussi de la sécurité"],
v2:["Écouter avant de donner un prix","Savoir qui décide","Repartir avec un prochain rendez-vous fixé"],
v3:["Un prix plancher fixé avant","Jamais de remise sans contrepartie","Une petite remise mange une grosse part du bénéfice"],
v4:["Prospecter chaque semaine, même carnet plein","Suivre le taux de transformation","Relancer rapporte plus que tout le reste"],
v5:["Sous le seuil, se faire connaître avant","Le mémoire parle du chantier du client","Demander sa note après un refus"],
k1:["Quoi, pour quand, à quel niveau, pourquoi","Faire redire la consigne","La mauvaise nouvelle en premier"],
k2:["Laisser finir, reformuler, agir, rappeler","Atelier contre pose : chercher l'information manquante","Répondre aux avis pour les futurs clients"],
k3:["Banquier : combien, pour quoi, comment je rembourse","Un accord oral se confirme par mail","La demande dans la première phrase"],
p1:["Le goulot limite toute la sortie","Charger à 80 ou 85 %","Planifier à l'envers depuis la date de pose"],
p2:["Connaître le support et l'accès avant de partir","Cocher la liste de chargement","Faire signer la réception le jour même"],
p3:["Comparer le prix rendu","Le stock est de l'argent immobilisé","Attestation de vigilance du sous-traitant tous les 6 mois"],
p4:["Vérifications obligatoires : responsabilité du patron","Acheter ou louer dépend des jours d'usage","Une machine non conforme se déduit du prix de rachat"],
r1:["Essai professionnel et questions sur des faits","Déclaration avant le premier jour","Garder quelqu'un coûte moins que le remplacer"],
r2:["Vérifier la convention collective","CSE à partir de 11 salariés","Au rachat, contrats et usages continuent"],
r3:["Fait, effet, écoute, attente, suite","Seul à seul et vite","La même règle pour tous"],
r4:["2 mois pour engager une procédure","Sanction proportionnée, jamais d'amende","Avocat avant toute rupture"],
s1:["Le dirigeant répond pénalement","Document unique dès le premier salarié","Accident déclaré sous 48 heures"],
s2:["Capter les fumées à la source d'abord","Permis de feu et surveillance après travaux","Une reprise évitée va droit au résultat"],
j1:["La réception fait démarrer les garanties","1 an, 2 ans, 10 ans","Plafonner les pénalités"],
j2:["Seules les activités déclarées sont couvertes","La perte d'exploitation paie les frais fixes","Demander 10 ans d'attestations au rachat"],
j3:["15 % jusqu'à 42 500 €, puis 25 %","Demander un délai avant l'échéance","Emprunt avant dividendes"],
g1:["Une petite dizaine de chiffres, à date fixe","Un seuil d'alerte déclenche une action","Le carnet se surveille en semaines"],
g2:["Réversible : vite ; irréversible : une page écrite","Je garde prix, trésorerie, recrutement, sécurité","Un budget sert à comparer"],
i1:["Contexte, données, demande, forme","Le tableur calcule, l'IA remplit","Plus l'erreur coûte cher, plus je contrôle"],
i2:["La grille de temps d'abord","Trois niveaux d'autonomie","Une automatisation à la fois"],
x1:["Des critères écrits avant de visiter","Congé de reprise : le poste m'attend","Démission : projet validé avant"],
x2:["Le marché caché passe par les experts-comptables et fournisseurs","Première rencontre : l'histoire, pas le prix","Confidentialité, aucun contact avec les salariés"],
x3:["L'EBE se corrige : salaire du patron, loyer, dépenses perso","Sept domaines à vérifier","Les en-cours et les usages cachent des surprises"],
x4:["EBE retraité × multiple","Prix des parts = valeur − dettes + trésorerie","La vraie limite : ce que l'entreprise peut rembourser"],
x5:["Apport, prêt d'honneur, crédit vendeur, banque","Couverture d'au moins 1,3 fois","Garder un coussin de trésorerie"],
x6:["Un résumé d'une page","Trois scénarios, dont un mauvais","Chaque faiblesse avec sa solution"],
x7:["Conditions suspensives","Garantie de passif, et sa propre garantie","Mon avocat, pas celui du vendeur"],
x8:["Écouter avant de changer","Sécurité et trésorerie tout de suite","30 minutes avec chacun"]
};

{
const R = (a, b, p = 1) => Math.round((a + Math.random() * (b - a)) / p) * p;
const e = n => Math.round(n).toLocaleString('fr-FR') + ' €', d = (n, k = 1) => n.toFixed(k).replace('.', ',');
/* g() rend : q énoncé, r réponse, u unité, t tolérance, a aide au 1er essai raté, f [valeur fausse, ce que ça révèle], c corrigé */
window.CALCULS = [
{id:'poids', m:'metier', t:'Poids d’une tôle', g(){ const L = R(1, 3, .5), l = R(1, 2, .5), h = R(3, 12), r = L * l * h * 7.85;
 return {q:`Une tôle d'acier de ${d(L)} m × ${d(l)} m en ${h} mm. Quel poids ?`, r, u:'kg', t:.03, a:'7,85 kg par m² et par mm d’épaisseur.', f:[[L * l * h, 'Tu as oublié de multiplier par 7,85.'], [L * l * 7.85, 'Tu as oublié l’épaisseur.']], c:`${d(L * l, 2)} m² × ${h} mm × 7,85 = **${Math.round(r)} kg**.`}; }},
{id:'tva', m:'compta', t:'TVA à payer', g(){ const v = R(40, 120, 5) * 1000, a = R(10, 35, 5) * 1000, s = R(5, 20, 5) * 1000, r = v * .2 - a * .2;
 return {q:`Dans le mois : ventes ${e(v)} HT à 20 %, facture en sous-traitance de bâtiment ${e(s)} HT, achats ${e(a)} HT à 20 %. Combien de TVA à payer ?`, r, u:'€', t:.005, a:'La facture de sous-traitance est en autoliquidation : quelle TVA porte-t-elle ?', f:[[(v + s) * .2 - a * .2, 'Tu as mis de la TVA sur la sous-traitance. En autoliquidation, il n’y en a pas sur ta facture.'], [v * .2, 'Tu as oublié de déduire la TVA de tes achats.'], [v * .2 + a * .2, 'La TVA des achats se retire, elle ne s’ajoute pas.']], c:`${e(v * .2)} collectés − ${e(a * .2)} déductibles + 0 € sur la sous-traitance = **${e(r)}**.`}; }},
{id:'amort', m:'compta', t:'Amortissement au prorata', g(){ const p = R(20, 80, 5) * 1000, n = [4, 5, 8, 10][R(0, 3)], m = [3, 4, 6, 9][R(0, 3)], r = p / n * m / 12;
 return {q:`Une machine à ${e(p)}, amortie sur ${n} ans, est utilisée ${m} mois la première année. Quelle charge cette année-là ?`, r, u:'€', t:.01, a:'Calcule d’abord une année entière, puis la part des mois.', f:[[p / n, `C’est la charge d’une année entière. Ici, seulement ${m} mois.`], [p, 'C’est le prix payé, pas la charge de l’année.']], c:`${e(p)} ÷ ${n} = ${e(p / n)} par an. × ${m}/12 = **${e(r)}**.`}; }},
{id:'ebe', m:'compta', t:'Calculer un EBE', g(){ const v = R(500, 1200, 50) * 1000, a = Math.round(v * .3 / 1e3) * 1e3, x = Math.round(v * .2 / 1e3) * 1e3, s = Math.round(v * R(36, 42) / 100 / 1e3) * 1e3, m = R(15, 35, 5) * 1000, r = v - a - x - s;
 return {q:`Ventes ${e(v)}, matière ${e(a)}, autres charges externes ${e(x)}, salaires et cotisations ${e(s)}, amortissements ${e(m)}. Quel est l'EBE ?`, r, u:'€', t:.005, a:'Une des lignes se trouve en dessous de l’EBE.', f:[[r - m, 'Tu as retiré l’amortissement : c’est le résultat d’exploitation, un étage plus bas.'], [v - a, 'Tu t’es arrêté à la marge sur matière.']], c:`${e(v)} − ${e(a)} − ${e(x)} − ${e(s)} = **${e(r)}**. L'amortissement vient après.`}; }},
{id:'bfr', m:'compta', t:'Besoin en fonds de roulement', g(){ const s = R(20, 60, 5) * 1000, c = R(90, 180, 10) * 1000, f = R(40, 80, 5) * 1000, t = R(20, 50, 5) * 1000, b = R(10, 50, 5) * 1000, r = s + c - f - t;
 return {q:`Stock ${e(s)}, clients ${e(c)}, banque ${e(b)}, fournisseurs ${e(f)}, dettes fiscales et sociales ${e(t)}. Quel est le BFR ?`, r, u:'€', t:.005, a:'La banque ne fait pas partie du besoin.', f:[[r + b, 'Tu as compté la banque. La trésorerie n’est pas un besoin.'], [s + c, 'Tu as oublié ce que les fournisseurs et l’État te laissent provisoirement.'], [s + c - f, 'Tu as oublié les dettes fiscales et sociales.']], c:`(${e(s)} + ${e(c)}) − (${e(f)} + ${e(t)}) = **${e(r)}**.`}; }},
{id:'horaire', m:'devis', t:'Coût horaire', g(){ const n = R(3, 8), h = R(1300, 1450, 50), f = Math.round(n * h * R(62, 88) / 1000) * 1000, r = f / (n * h);
 return {q:`Frais de l'année hors matière et sous-traitance : ${e(f)}. ${n} personnes produisent, ${h} heures vendables chacune. Quel coût pour une heure ?`, r, u:'€', t:.01, a:'Combien d’heures vendables au total ?', f:[[f / (n * 1607), 'Tu as pris les heures payées. Seules les heures vendables comptent.'], [f / h, 'Tu as oublié de compter toute l’équipe.']], c:`${n} × ${h} = ${(n * h).toLocaleString('fr-FR')} heures. ${e(f)} ÷ ${(n * h).toLocaleString('fr-FR')} = **${d(r, 2)} €**.`}; }},
{id:'marge', m:'devis', t:'Prix pour une marge voulue', g(){ const c = R(8, 60) * 100, p = [15, 20, 25, 30, 40][R(0, 4)], r = c / (1 - p / 100);
 return {q:`Un ouvrage te coûte ${e(c)}. Tu veux garder ${p} % du prix de vente. À combien le vends-tu HT ?`, r, u:'€', t:.01, a:`Le coût représente ${100 - p} % du prix.`, f:[[c * (1 + p / 100), `Tu as ajouté ${p} % au coût. Ta marge ne serait que de ${d(p / (100 + p) * 100)} % du prix.`]], c:`${e(c)} ÷ ${d(1 - p / 100, 2)} = **${e(r)}**.`}; }},
{id:'derape', m:'devis', t:'Marge réelle d’un chantier', g(){ const m = R(6, 30) * 100, h = R(4, 30), c = R(65, 88), r = m - h * c;
 return {q:`Marge prévue ${e(m)}. Le chantier a pris ${h} heures de plus, à ${c} € de coût horaire. Quelle marge réelle ? (négative si perte)`, r, u:'€', t:.01, a:'Chaque heure en trop coûte le coût horaire complet.', f:[[m + h * c, 'Les heures en trop enlèvent de la marge.'], [h * c, 'C’est le coût du dépassement. Il reste à le retirer de la marge prévue.']], c:`${h} × ${c} = ${e(h * c)}. ${e(m)} − ${e(h * c)} = **${e(r)}**.`}; }},
{id:'solde', m:'tresorerie', t:'Solde de fin de mois', g(){ const s = R(10, 50, 5) * 1000, c = R(50, 90, 5) * 1000, a = R(5, 20, 5) * 1000, f = R(25, 45, 5) * 1000, w = R(25, 40, 5) * 1000, o = R(10, 25, 5) * 1000, k = R(5, 20, 5) * 1000, r = s + c - f - w - o;
 return {q:`Début de mois ${e(s)}. Clients attendus ${e(c)}. Factures envoyées ce mois-ci mais payables le mois prochain : ${e(k)}. Fournisseurs ${e(f)}, salaires ${e(w)}, TVA et divers ${e(o)}. Quel solde à la fin ?`, r, u:'€', t:.005, a:'Seul ce qui entre et sort vraiment ce mois-ci compte.', f:[[r + k, 'Tu as compté des factures qui seront payées le mois prochain.'], [r - s, 'Tu as oublié le solde de départ.']], c:`${e(s)} + ${e(c)} − ${e(f)} − ${e(w)} − ${e(o)} = **${e(r)}**.`}; }},
{id:'seuil', m:'tresorerie', t:'Seuil de rentabilité', g(){ const v = R(600, 1200, 100) * 1000, p = R(30, 45, 5), f = Math.round(v * (100 - p) / 100 * R(80, 95) / 100 / 1000) * 1000, r = f / (1 - p / 100);
 return {q:`Frais fixes ${e(f)}. Matière et sous-traitance représentent ${p} % des ventes. Quel est le seuil de rentabilité ?`, r, u:'€', t:.01, a:`Sur 100 € vendus, il reste ${100 - p} € pour payer les frais fixes.`, f:[[f, 'Vendre le montant des frais fixes ne suffit pas : il faut aussi payer la matière.'], [f * (1 + p / 100), 'On divise par le taux de marge, on n’ajoute pas un pourcentage.'], [f / (p / 100), 'Tu as divisé par la part de matière au lieu de ce qui reste.']], c:`${e(f)} ÷ ${d(1 - p / 100, 2)} = **${e(r)}**.`}; }},
{id:'remise', m:'commercial', t:'Effet d’une remise', g(){ const p = R(5, 20) * 1000, b = R(8, 15), x = [3, 5][R(0, 1)], r = x / b * 100;
 return {q:`Vente à ${e(p)}, bénéfice prévu ${b} % du prix. Tu accordes ${x} % de remise. Quel pourcentage de ton bénéfice as-tu donné ?`, r, u:'%', t:.02, a:'Compare la remise en euros au bénéfice en euros.', f:[[x, 'C’est la part du prix, pas la part du bénéfice.'], [b - x, 'C’est ce qu’il te reste, en part du prix.']], c:`Remise ${e(p * x / 100)}, bénéfice ${e(p * b / 100)}. ${x} ÷ ${b} = **${d(r)} %** du bénéfice.`}; }},
{id:'transfo', m:'commercial', t:'Taux de transformation', g(){ const n = R(15, 45, 5), g = R(4, 12), r = g / n * 100;
 return {q:`Tu as envoyé ${n} devis, ${g} sont signés. Quel est ton taux de transformation ?`, r, u:'%', t:.02, a:'Signés ÷ envoyés.', f:[[n / g, 'Tu as inversé : c’est le nombre de devis à envoyer pour une commande.']], c:`${g} ÷ ${n} = **${d(r)} %**.`}; }},
{id:'fourn', m:'production', t:'Comparer deux fournisseurs', g(){ const q = R(4, 15) * 100, a = R(140, 160) / 100, t = R(60, 140, 10), r = q * a + t;
 return {q:`Fournisseur : ${d(a, 2)} € le kilo, livraison ${t} €. Tu commandes ${q} kg. À combien revient la commande livrée ?`, r, u:'€', t:.005, a:'Le prix rendu comprend tout.', f:[[q * a, 'Tu as oublié la livraison.']], c:`${q} × ${d(a, 2)} + ${t} = **${e(r)}**, soit ${d(r / q, 2)} € le kilo rendu.`}; }},
{id:'louer', m:'production', t:'Louer ou acheter', g(){ const p = R(20, 50, 2) * 1000, n = [5, 8, 10][R(0, 2)], m = R(10, 25) * 100, l = R(120, 260, 10), r = (p / n + m) / l;
 return {q:`Acheter : ${e(p)} sur ${n} ans, plus ${e(m)} d'entretien par an. Louer : ${l} € par jour. À partir de combien de jours par an l'achat devient-il intéressant ?`, r, u:'jours', t:.04, a:'Calcule le coût d’une année de possession, puis compare au prix d’un jour.', f:[[p / n / l, 'Tu as oublié l’entretien.'], [p / l, 'Tu as compté tout le prix sur une seule année.']], c:`${e(p / n)} + ${e(m)} = ${e(p / n + m)} par an. ÷ ${l} = **${d(r)} jours**.`}; }},
{id:'reprises', m:'securite', t:'Coût des reprises', g(){ const v = R(6, 14) * 100000, p = R(2, 5), x = [25, 50][R(0, 1)], r = v * p / 100 * x / 100;
 return {q:`Les reprises coûtent ${p} % de ${e(v)} de ventes. Tu les réduis de ${x} %. Combien gagnes-tu avant impôt ?`, r, u:'€', t:.01, a:'D’abord le coût total des reprises.', f:[[v * p / 100, 'C’est le coût total des reprises, pas ce que tu économises.'], [v * x / 100, 'Le pourcentage porte sur les reprises, pas sur les ventes.']], c:`${e(v)} × ${p} % = ${e(v * p / 100)}. × ${x} % = **${e(r)}**.`}; }},
{id:'is', m:'droit', t:'Impôt sur les sociétés', g(){ const b = R(50, 160, 5) * 1000, r = 42500 * .15 + (b - 42500) * .25;
 return {q:`Bénéfice imposable : ${e(b)}. La société a droit au taux réduit. Quel impôt ?`, r, u:'€', t:.005, a:'Deux tranches : jusqu’à 42 500 €, puis au-delà.', f:[[b * .25, 'Tu as oublié la première tranche à 15 %.'], [b * .15, 'Le taux de 15 % ne s’applique que jusqu’à 42 500 €.']], c:`42 500 × 15 % = 6 375 €. ${e(b - 42500)} × 25 % = ${e((b - 42500) * .25)}. Total **${e(r)}**.`}; }},
{id:'occup', m:'pilotage', t:'Taux d’heures vendues', g(){ const p = R(4, 9) * 160, v = Math.round(p * R(62, 92) / 100), r = v / p * 100;
 return {q:`${p} heures payées ce mois-ci, ${v} vendues. Quel taux d'heures vendues ?`, r, u:'%', t:.015, a:'Vendues ÷ payées.', f:[[100 - r, 'C’est la part des heures non vendues.']], c:`${v} ÷ ${p} = **${d(r)} %**. ${r < 80 ? 'Sous 80 % : à creuser.' : 'Au-dessus de 80 % : correct.'}`}; }},
{id:'iaerreur', m:'ia', t:'Corriger l’IA', g(){ const c = R(10, 60) * 100, p = [20, 25, 30][R(0, 2)], r = c / (1 - p / 100);
 return {q:`L'IA écrit : « Coût ${e(c)}. Pour ${p} % de marge sur le prix de vente, vendez à ${e(c * (1 + p / 100))}. » C'est faux. Quel est le bon prix ?`, r, u:'€', t:.01, a:'Elle a appliqué le pourcentage au coût, pas au prix.', f:[[c * (1 + p / 100), 'C’est justement la réponse fausse de l’IA.']], c:`${e(c)} ÷ ${d(1 - p / 100, 2)} = **${e(r)}**.`}; }},
{id:'ebr', m:'reprise', t:'EBE retraité', g(){ const E = R(80, 180, 10) * 1000, s = R(10, 40, 5) * 1000, n = R(55, 70, 5) * 1000, p = R(3, 12) * 1000, r = E - (n - s) + p;
 return {q:`EBE affiché ${e(E)}. Le patron se coûte ${e(s)}, un dirigeant normal ${e(n)}. ${e(p)} de dépenses personnelles passent dans la société. EBE retraité ?`, r, u:'€', t:.005, a:'Le salaire manquant se retire, les dépenses personnelles se remettent.', f:[[E - n + p, 'Tu as retiré tout le salaire normal. Seul l’écart compte : une partie est déjà payée.'], [E - (n - s) - p, 'Les dépenses personnelles vont disparaître : elles s’ajoutent.'], [E - (n - s), 'Tu as oublié les dépenses personnelles.']], c:`${e(E)} − ${e(n - s)} + ${e(p)} = **${e(r)}**.`}; }},
{id:'parts', m:'reprise', t:'Prix des parts', g(){ const E = R(40, 120, 5) * 1000, k = R(3, 5), b = R(70, 120, 10) * 1000, t = R(20, 60, 10) * 1000, r = E * k - b + t;
 return {q:`EBE retraité ${e(E)}, multiple ${k}, dettes bancaires ${e(b)}, trésorerie ${e(t)}. Prix des parts ?`, r, u:'€', t:.005, a:'Pars de la valeur de l’entreprise, puis corrige avec ce qu’elle doit et ce qu’elle a.', f:[[E * k, 'C’est la valeur de l’entreprise, pas le prix des parts.'], [E * k + b - t, 'Signes inversés : les dettes se retirent, la trésorerie s’ajoute.'], [E * k - b, 'Tu as oublié la trésorerie.']], c:`${e(E)} × ${k} = ${e(E * k)}. − ${e(b)} + ${e(t)} = **${e(r)}**.`}; }},
{id:'couv', m:'reprise', t:'Couverture des remboursements', g(){ const E = R(60, 130, 5) * 1000, i = R(3, 12) * 1000, a = R(5, 20, 5) * 1000, b = Math.round((E - i - a) / (R(95, 170) / 100) / 1000) * 1000, r = (E - i - a) / b;
 return {q:`EBE retraité ${e(E)}, impôt ${e(i)}, ancien emprunt ${e(a)} par an. Le rachat demande ${e(b)} de remboursement par an. Combien de fois est-il couvert ?`, r, u:'fois', t:.02, a:'Calcule d’abord ce qui reste disponible.', f:[[E / b, 'Tu as oublié l’impôt et l’ancien emprunt.'], [b / (E - i - a), 'Tu as inversé la division.']], c:`Disponible : ${e(E - i - a)}. ÷ ${e(b)} = **${d(r, 2)} fois**. ${r >= 1.3 ? 'Confortable.' : r >= 1 ? 'Trop tendu : il faut viser 1,3.' : 'Impossible à rembourser.'}`}; }}
];
}

window.CAS = [
{id:'comprendre', b:'Comprendre', t:'Le portail de Mme Leroy', x:"Mme Leroy veut un portail en acier de 4 m, en bord de Loire, posé avant le mariage de sa fille dans 7 semaines. Ton chef d'atelier annonce 2 semaines de fabrication. Le galvaniseur prend 2 semaines, le thermolaqueur 2 semaines. Elle demande si elle peut payer « tout à la fin ».\nQue lui réponds-tu, et comment organises-tu l'affaire, de la commande à l'encaissement ?",
 g:["J'additionne les délais et je vois qu'il ne reste presque aucune marge","Je pense aux étapes avant fabrication : cotes, plan validé, achat","Je propose une protection adaptée à l'extérieur humide","Je demande un acompte et j'explique pourquoi","Je prévois une solution si le délai glisse, et je l'écris"]},
{id:'argent', b:"L'argent", t:'Le carnet plein et la banque vide', x:"Fin janvier. Il te reste 12 000 € en banque. Salaires de 29 000 € dans 5 jours. Clients en retard : 22 000 € (28 jours) et 9 000 € (6 jours). Un marché de 80 000 € démarre dans 3 semaines, avec 24 000 € d'acier à acheter. Le carnet est plein pour 3 mois et tu gagnes de l'argent.\nQue fais-tu aujourd'hui, cette semaine, ce mois-ci ?",
 g:["J'appelle moi-même les deux clients aujourd'hui","Je préviens la banque avant l'échéance, avec une prévision","Je négocie un acompte sur le marché ou un délai sur l'acier","Je n'utilise pas la TVA ou les cotisations comme solution cachée","J'explique la cause : le besoin en fonds de roulement, pas la rentabilité"]},
{id:'vendre', b:'Vendre et parler', t:'L’acheteur pressé', x:"Un industriel te consulte pour 60 m de garde-corps. Ton devis : 23 500 €, coût de revient 20 400 €. L'acheteur appelle : « Vous êtes 12 % trop cher. Alignez-vous avant ce soir et c'est signé. »\nÉcris exactement ce que tu lui dis, puis ton prix plancher et tes contreparties.",
 g:["Je demande à quoi il me compare avant de bouger","Je connais ma marge : 3 100 €, donc 12 % me ferait presque tout perdre","Je propose une contrepartie, pas une remise sèche","Je parle de sécurité, de norme et de délai, pas seulement de prix","Je suis prêt à dire non"]},
{id:'produire', b:'Produire et encadrer', t:'Le meilleur soudeur', x:"Ton meilleur soudeur arrive en retard depuis trois semaines et a répondu sèchement au plus jeune devant tout le monde. Il a aussi arrêté de mettre son masque ventilé sur l'inox. Le chef d'atelier te dit : « Laisse, c'est notre meilleur. »\nPrépare l'entretien : tes phrases, l'ordre, et la suite.",
 g:["Je le vois seul, vite, et je cite des faits datés","Je sépare la sécurité, non négociable, du reste","Je lui demande ce qui se passe et j'écoute","Je fixe une attente claire et une date de point","Je parle aussi au chef d'atelier : la règle vaut pour tous"]},
{id:'regles', b:'Les règles', t:'Le chantier qui tourne mal', x:"Tu as posé un escalier dans un commerce. Le client l'utilise depuis 2 mois, refuse de signer la réception, retient 9 000 €, et t'annonce 500 € de pénalités par jour pour 10 jours de retard. Tu retrouves un mail où il demandait lui-même de décaler la pose d'une semaine.\nQuelle est ta stratégie, dans l'ordre ?",
 g:["Je rassemble contrat, mails, photos et dates","J'utilise le mail : 7 des 10 jours viennent de sa demande","Je convoque à la réception par recommandé","Je cherche d'abord un accord écrit","Je connais la suite : mise en demeure, puis avocat"]},
{id:'diriger', b:'Diriger', t:'Le tableau du lundi', x:"Ce lundi : trésorerie 61 000 €, carnet 5 semaines (11 il y a deux mois), devis gagnés 19 %, heures vendues 71 %, une grosse commande de machine à signer pour 48 000 €.\nQu'est-ce que tu comprends, que décides-tu cette semaine, et que confies-tu à l'IA ?",
 g:["Je vois que la baisse du carnet est le vrai sujet","Je relie les heures non vendues au manque de travail","Je suspends la machine, décision chère et difficile à défaire","Je lance des relances et de la prospection avec des chiffres et des dates","Je confie les relances écrites et l'analyse à l'IA, je garde les appels et la décision"]},
{id:'reprendre', b:'Reprendre', t:'Le grand oral du banquier', x:"Une métallerie de 9 salariés est à vendre 280 000 €. Ventes 1 100 000 €, EBE affiché 105 000 €. Le patron se coûte 25 000 € et son fils, chef d'atelier, partira avec lui. Le premier client fait 38 % des ventes. Dettes 60 000 €, trésorerie 45 000 €. Tu as 60 000 € d'apport.\nFais ton analyse, donne ton prix, tes conditions, et la présentation que tu ferais au banquier en 10 lignes.",
 g:["Je retraite l'EBE : autour de 70 000 € avec un salaire normal de 60 000 €","J'arrive à un prix plus bas : par exemple 4 × 70 000 − 60 000 + 45 000 = 265 000 €, avant de compter les risques","Je traite le départ du chef d'atelier comme un risque majeur","Je traite la dépendance au client de 38 %","Je pose des conditions : accompagnement, crédit vendeur, garantie de passif, et je vérifie que ça se rembourse"]}
];
