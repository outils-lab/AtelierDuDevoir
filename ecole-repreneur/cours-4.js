/* École du repreneur : contenu des cours (4/4) — règles, pilotage, IA, reprise */
COURS.push({id:'droit', bloc:'Les règles', t:'Droit, assurances, impôts', d:"Les règles qui protègent l'entreprise, et celles qui coûtent cher quand on les oublie.",
seule:["Rappeler toutes les échéances fiscales et d'assurance","Surligner les clauses risquées d'un contrat","Préparer la mise en demeure type"],
prep:["Comparer deux contrats d'assurance","Résumer un litige pour l'avocat"],
toi:["Signer","Déclarer tes vraies activités à l'assureur","Choisir de transiger ou d'aller au procès"],
ask:["Lis ce contrat de sous-traitance : quelles clauses peuvent me coûter de l'argent ?","Mon assurance décennale couvre-t-elle tout ce que je fais ? Voici le contrat et la liste de mes ouvrages."],
l:[
{id:'j1', t:"Contrat, réception, garanties", o:"Suivre la vie juridique d'un chantier.",
x:`# Le contrat
Devis signé, marché, ou contrat de sous-traitance. Cinq clauses à lire avant tout : **prix** (ferme ou révisable), **délai**, **pénalités**, **paiement**, **qui fait quoi**.
Les pénalités de retard doivent avoir un **plafond**, en général 5 % du marché. Sans plafond, négocie-le.
# La réception
Le client accepte l'ouvrage, avec ou sans réserves. C'est la date la plus importante du chantier. Elle fait démarrer :
| Garantie | Durée | Couvre |
| Parfait achèvement | 1 an | Tous les défauts signalés |
| Bon fonctionnement | 2 ans | Éléments d'équipement : motorisation, serrure |
| Décennale | 10 ans | Solidité, ou ouvrage inutilisable |
# Le litige
- Réunis les écrits, les photos, les dates.
- Cherche un accord : il coûte presque toujours moins cher qu'un procès.
- Mets l'accord par écrit, avec « pour solde de tout compte ».
- Sinon : mise en demeure, médiation, puis tribunal.
Une expertise judiciaire dure souvent plus d'un an. **Un mauvais accord vaut parfois mieux qu'un bon procès.**`,
cas:"Un marché prévoit 500 € de pénalités par jour, sans plafond. Bertin a 18 jours de retard : 9 000 €, soit tout son bénéfice sur l'affaire.",
ex:["Un client utilise l'escalier depuis 4 mois mais refuse de signer la réception et de payer le solde de 6 000 €. Que fais-tu ?","Tu envoies une convocation à la réception en **recommandé**, avec une date. S'il ne vient pas, tu constates par écrit que l'ouvrage est utilisé. L'usage et le paiement de l'essentiel peuvent valoir **réception tacite**. Puis mise en demeure pour le solde, et avocat si besoin."],
ia:"Elle lit 40 pages en une minute et te sort les cinq clauses à négocier. L'avocat valide pour les gros marchés.",
q:[["La garantie décennale dure :",["2 ans","5 ans","10 ans"],2,"À partir de la réception."],
["Des pénalités sans plafond dans un contrat :",["C'est normal","Se négocient avant de signer","Sont payées par l'assurance"],1,"Un plafond de 5 % est courant."],
["Ce qui fait démarrer les garanties :",["La commande","La réception","La dernière facture"],1,"D'où l'intérêt d'un procès-verbal daté et signé."]]},
{id:'j2', t:"Les assurances", o:"Vérifier que tu es couvert pour ce que tu fais vraiment.",
x:`# Les obligatoires
- **Décennale** : pour les travaux de construction. L'attestation doit accompagner devis et factures. Travailler sans elle est un délit.
- **Véhicules**.
- **Mutuelle** des salariés, et prévoyance selon la convention.
# Les indispensables
- **Responsabilité civile professionnelle** : le poseur casse une baie vitrée.
- **Locaux, machines, stock**.
- **Perte d'exploitation** : après un incendie, elle paie les frais fixes pendant l'arrêt.
- **Protection juridique**.
- **Homme-clé** : si toi ou le chef d'atelier êtes arrêtés longtemps.
- **Cyber** : faux virement, données bloquées.
# Le piège des activités déclarées
L'assureur ne couvre que les **activités déclarées**. Si le contrat dit « serrurerie » et que tu poses une charpente métallique, tu n'es pas assuré.
Au rachat, demande : les contrats, les attestations des **10 dernières années**, et l'historique des sinistres.
# La question à poser à l'assureur
« Voici la liste complète de ce que je fabrique et pose, avec les hauteurs et les montants. **Confirmez-moi par écrit que tout est couvert.** »`,
cas:"Le contrat de Bertin couvre la « serrurerie-métallerie » jusqu'à 100 000 € par chantier. L'an dernier, il a fait un marché de 140 000 €.",
ex:["L'atelier brûle. Bâtiment et machines sont assurés, pas la perte d'exploitation. Que se passe-t-il pendant 6 mois ?","Les machines seront remboursées, mais **les frais fixes courent** : environ 510 000 ÷ 2 = 255 000 € pour 6 mois, avec presque aucune vente. L'entreprise ne s'en relève sans doute pas."],
ia:"Donne-lui le contrat et la liste de tes ouvrages : elle repère les trous de garantie. Tu fais confirmer par l'assureur.",
q:[["Une activité non déclarée à l'assureur est :",["Couverte quand même","Non couverte","Couverte à 50 %"],1,"C'est la mauvaise surprise la plus fréquente."],
["Après un incendie, qu'est-ce qui paie les frais fixes ?",["La perte d'exploitation","La décennale","L'Urssaf"],0,"Beaucoup de petites entreprises ne l'ont pas."],
["Au rachat, on demande les attestations décennales :",["De l'année","Des 10 dernières années","Aucune"],1,"Les ouvrages passés restent sous garantie."]]},
{id:'j3', t:"Impôts et cotisations", o:"Connaître les échéances et ne pas se faire surprendre.",
x:`# L'impôt sur les sociétés
- **15 %** jusqu'à 42 500 € de bénéfice, sous conditions (société détenue surtout par des personnes physiques, capital entièrement versé, moins de 10 millions d'euros de ventes).
- **25 %** au-delà.
Bertin : 42 500 × 15 % + 17 500 × 25 % = 6 375 + 4 375 = **10 750 €**. Payé en 4 acomptes, plus un solde.
# Les autres
- **TVA** : chaque mois en général.
- **Cotisations sociales** : chaque mois ou trimestre.
- **CFE** en décembre. **CVAE** : selon la taille et l'année, à vérifier.
- **Taxe sur les véhicules**, taxe foncière si tu possèdes les murs.
# Te payer
| | Salaire ou rémunération | Dividendes |
| Quand | Chaque mois | Une fois les comptes approuvés |
| Condition | Trésorerie | Bénéfice, et capital remboursé d'abord |
| Protection sociale | Oui | Presque aucune |
La première année, prévois une **rémunération modeste mais réelle**. Et compte l'emprunt de rachat avant les dividendes.
# Le contrôle fiscal
Ce qui est regardé : TVA, dépenses personnelles, véhicules, en-cours. Avec des pièces rangées, ça se passe bien.
**Une difficulté à payer ?** Appelle l'Urssaf ou les impôts **avant** l'échéance : un délai se négocie.`,
cas:"Le bénéfice record d'une bonne année crée un gros solde d'impôt au printemps suivant, au moment où l'activité est calme. À prévoir dans le plan de trésorerie.",
ex:["Bénéfice imposable : 100 000 €. Calcule l'impôt sur les sociétés avec le taux réduit.","42 500 × 15 % = 6 375. 57 500 × 25 % = 14 375. Total : **20 750 €**, soit 20,75 %."],
ia:"Elle tient l'échéancier et estime l'impôt chaque mois. Les déclarations restent chez l'expert-comptable.",
q:[["Le taux réduit d'impôt sur les sociétés est de :",["5,5 %","15 % jusqu'à 42 500 €","20 %"],1,"Puis 25 % au-delà."],
["Tu ne pourras pas payer l'Urssaf le mois prochain :",["Tu attends la relance","Tu demandes un délai avant l'échéance","Tu paies en espèces"],1,"Une demande faite à temps est souvent acceptée."],
["Les dividendes sont versés :",["Quand on veut","Après un bénéfice et l'approbation des comptes","Tous les mois"],1,"Et en gardant de quoi rembourser l'emprunt."]]}
]});

COURS.push({id:'pilotage', bloc:'Diriger', t:'Piloter', d:"Voir où va la boîte et décider à temps.",
seule:["Le tableau de bord mis à jour chaque nuit","Le résumé du lundi matin","Les alertes sur seuil"],
prep:["Trois scénarios avant une décision","Le budget de l'année"],
toi:["Décider","Garder du temps pour réfléchir","Dire non"],
ask:["Fais-moi le résumé de la semaine en 10 lignes : ce qui va, ce qui m'inquiète, ce que je dois décider.","Donne-moi les arguments contre ma décision d'acheter cette machine."],
l:[
{id:'g1', t:"Le tableau de bord", o:"Suivre 8 chiffres, pas 80.",
x:`| Indicateur | Rythme | Alerte pour Bertin |
| Trésorerie, et prévision à 3 mois | Semaine | Moins de 45 000 € |
| Factures clients en retard | Semaine | Plus de 20 000 € |
| Devis envoyés, taux gagné | Semaine | Moins de 25 % |
| Carnet, en semaines d'atelier | Semaine | Moins de 6 |
| Heures vendues ÷ heures payées | Mois | Moins de 80 % |
| Marge par chantier terminé | Mois | Écart de plus de 10 % |
| EBE cumulé contre budget | Mois | En retard de 10 % |
| Accidents, presque accidents, reprises | Mois | Le premier |
# La règle
**Un chiffre qui ne déclenche aucune action ne sert à rien.** Pour chacun, note d'avance : « si ça passe sous ce seuil, je fais… »
# Le rythme du patron
- **Lundi matin, 45 minutes** : tableau, relances, priorités.
- **Une fois par mois, 2 heures** : résultat, marge, écarts, avec l'expert-comptable si besoin.
- **Une fois par trimestre, une demi-journée hors de l'atelier** : où on va ?`,
cas:"Le carnet de Bertin passe de 11 à 5 semaines entre septembre et novembre. L'ancien patron l'a vu en janvier, quand l'atelier s'est retrouvé vide.",
ex:["Ton équipe est payée 640 heures ce mois-ci, dont 460 vendues. Quel est le taux, et qu'est-ce que ça t'indique ?","460 ÷ 640 = **72 %**, sous le seuil de 80 %. Soit le carnet est trop faible, soit il y a trop d'attente, de reprises ou d'heures non notées. Tu cherches lequel **avant** d'agir."],
ia:"C'est l'automatisation la plus utile après les relances. Condition : heures, factures et devis saisis au fil de l'eau.",
q:[["Combien d'indicateurs suivre au début ?",["Une petite dizaine","Tous ceux du logiciel","Un seul"],0,"Peu, mais regardés à date fixe."],
["Un carnet tombé à 5 semaines doit déclencher :",["Une fête","De la prospection immédiate","Un licenciement"],1,"L'effet de la prospection prend du temps."],
["Un indicateur utile :",["Déclenche une action prévue","Est joli","Fait plaisir au banquier"],0,"Sinon, supprime-le."]]},
{id:'g2', t:"Décider et déléguer", o:"Ne pas devenir le goulot de ta propre entreprise.",
x:`# Le piège du repreneur
Tout vérifier, tout valider, répondre à tout. En trois mois, plus rien n'avance sans toi, et tu es épuisé.
# Trier ses décisions
- **Réversible et pas chère** : décide vite, ou laisse décider.
- **Chère ou irréversible** : une nuit, un avis extérieur, un calcul.
Pour les grosses décisions, écris une page : le problème, trois solutions dont « ne rien faire », le coût, le risque, ton choix. Relis-la dans six mois.
# Ce que tu gardes
Trésorerie, prix, recrutements, gros clients, sécurité.
# Ce que tu délègues
Planning quotidien au chef d'atelier, relances simples à l'assistante ou à l'IA, achats courants avec un plafond.
# Budget de l'année
En novembre, tu écris : ventes prévues, marge, frais, embauches, investissements. Puis tu compares chaque mois. **Un budget faux mais suivi vaut mieux que pas de budget.**
# Et toi ?
Un patron épuisé décide mal. Bloque tes congés dans le planning comme un chantier. Et trouve un groupe d'autres patrons.`,
cas:"Le repreneur fixe un plafond : le chef d'atelier achète seul jusqu'à 500 €. Fini les 15 appels par jour pour des disques à meuler.",
ex:["Classe ces décisions : changer de fournisseur de gaz, signer un bail de 9 ans, embaucher un commercial, repeindre l'atelier. Lesquelles demandent une page écrite, et pourquoi ?","**Le bail** et **l'embauche** : chères et difficiles à défaire. Le gaz (sauf contrat long) et la peinture se décident vite, voire se délèguent."],
ia:"Demande-lui toujours l'avis contraire : « donne-moi les cinq raisons de ne pas le faire ». Elle a tendance à te dire oui.",
q:[["Une décision facile à annuler :",["Se prend vite","Demande un mois d'étude","Se vote"],0,"Garde ton énergie pour les autres."],
["Que ne délègues-tu pas ?",["L'achat des disques","La politique de prix","Le rangement"],1,"Prix et trésorerie sont le cœur de ton rôle."],
["Un budget sert surtout à :",["Être exact","Comparer et réagir","Remplir un dossier"],1,"C'est l'écart qui t'apprend quelque chose."]]}
]});

COURS.push({id:'ia', bloc:'Diriger', t:"Travailler avec l'IA", d:"Ce qu'elle fait à ta place, ce que tu vérifies, ce que tu ne lui donnes pas.",
seule:["Relances, comptes rendus, classement, rappels, tri d'annonces","Devis standards avec une grille éprouvée","Tableau de bord et résumé du lundi"],
prep:["Tout ce qui se rédige, se compare ou s'analyse"],
toi:["Vérifier","Décider","Protéger les données"],
ask:["Voici ma semaine type. Quelles tâches peux-tu faire entièrement, et dans quel ordre les automatiser ?","Quelle information te manque pour répondre sérieusement ?"],
l:[
{id:'i1', t:"Bien demander, bien vérifier", o:"Obtenir une réponse utile et repérer une réponse fausse.",
x:`# Demander
Donne quatre choses : **le contexte, les données, ce que tu veux, la forme**.
Faible : « Fais-moi un devis de portail. »
Fort : « Je suis métallier. Portail battant acier 4 m × 1,60 m, deux vantaux, thermolaqué, pose comprise à 25 km. Voici ma grille. Remplis le tableau, ne devine aucun temps, et liste ce qui manque. »
La phrase magique : **« Pose-moi des questions avant de répondre. »**
# Vérifier
L'IA se trompe avec assurance. Contrôle toujours :
- les **calculs** : fais-les faire par un tableur ;
- les **règles et montants** : demande la source et la date ;
- les **dimensions** : relis la cote d'origine ;
- ce qui **part à l'extérieur** : lis avant d'envoyer.
# Le test du patron
« Si c'est faux, qu'est-ce que ça me coûte ? »
- Presque rien : laisse faire.
- De l'argent : contrôle par sondage.
- Une vie, un procès, un gros chèque : **contrôle humain à chaque fois**.
# Les données
Ne mets pas n'importe où les bulletins de paie, dossiers médicaux, RIB ou plans confidentiels. Choisis une offre professionnelle, lis comment les données sont utilisées, et retire les noms quand tu peux.`,
cas:"Une IA rédige un devis parfait… avec 6,5 m au lieu de 5,6 m. Le client signe. L'erreur coûte 740 €.",
ex:["Trouve l'erreur dans cette réponse d'IA : « Coût de revient 3 000 €. Pour 25 % de marge sur le prix de vente, vendez à 3 750 €. »","À 3 750 €, la marge est de 750 ÷ 3 750 = **20 %**. Pour 25 % : 3 000 ÷ 0,75 = **4 000 €**. L'erreur est très courante, chez les IA comme chez les patrons."],
ia:"Toute cette leçon parle d'elle. L'exercice est à refaire régulièrement : demande-lui une réponse avec une erreur cachée, et cherche-la.",
q:[["Pour un calcul de prix, le plus sûr :",["Laisser l'IA calculer de tête","L'IA remplit un tableur qui calcule","Faire confiance si c'est bien écrit"],1,"Des formules fixes ne se trompent pas d'une fois sur l'autre."],
["Que faire d'une règle juridique citée par l'IA ?",["L'appliquer","Demander la source et la date, puis vérifier","L'ignorer"],1,"Elle peut citer un texte périmé."],
["Une tâche où une erreur ne coûte presque rien :",["Peut être laissée à l'IA","Doit être refaite à la main","Est inutile"],0,"Garde ton attention pour ce qui compte."]]},
{id:'i2', t:"La chaîne automatique du devis", o:"Construire l'automatisation qui te fera gagner le plus.",
x:`# Le trajet
- La demande arrive par mail ou formulaire.
- L'IA relève dimensions, matière, finition, lieu, et repère ce qui manque.
- Elle prépare la question au client.
- Elle remplit le tableur de chiffrage. **Le tableur calcule.**
- Elle met en page le devis avec tes « non compris ».
- **Tu valides.**
- Il part. Relances à 7 et 15 jours.
- Signature : facture d'acompte, liste d'achat, créneau, dossier de pose.
# Les trois niveaux
| Niveau | Ce que tu fais | Quand |
| 1 | Tu relis tout | Les 30 premiers devis |
| 2 | Tu valides d'un clic | Écart prévu/réel sous 10 % |
| 3 | Envoi direct | Ouvrages standards, petit montant, client connu |
# Ce qu'il faut avant
Une grille de temps issue de **30 à 50 chantiers réels**, des prix matière à jour, un coût horaire juste, une marge minimale.
# Les autres automatisations, dans l'ordre
Relances d'impayés → prévision de trésorerie → classement des factures → échéances → compte rendu de chantier dicté → tableau du lundi → tri des appels d'offres.
Une à la fois. **Une automatisation non surveillée fabrique des erreurs à grande vitesse.**`,
cas:"Avant : 2 h 15 par devis, 9 jours de délai. Après, sur les garde-corps droits : 20 minutes, le lendemain. Répondre le premier fait gagner des affaires.",
ex:["Quels garde-fous mets-tu avant de passer au niveau 3 ?","Un **montant maximum**, une **liste fermée d'ouvrages**, une **marge minimale** bloquante, aucune structure porteuse, une copie de chaque devis dans ta boîte, et un contrôle au hasard de 1 devis sur 10."],
ia:"Pour commencer dès maintenant, sers-toi du calculateur de l'onglet Outils : c'est la même logique, en petit.",
q:[["Avant d'automatiser les devis, il faut :",["Un joli modèle","Une grille de temps fiable","Un nouveau téléphone"],1,"Sans elle, tu automatises des prix faux."],
["L'envoi sans validation est acceptable pour :",["Un escalier porteur sur mesure","Un ouvrage standard de petit montant","Tous les devis"],1,"Et avec des garde-fous."],
["On automatise :",["Tout en même temps","Une tâche à la fois, en la surveillant","Rien"],1,"Sinon tu ne sais plus d'où vient l'erreur."]]}
]});

COURS.push({id:'reprise', bloc:'Reprendre', t:'Reprendre une entreprise', d:"De l'idée aux 100 premiers jours : chercher, analyser, financer, négocier, signer.",
seule:["Surveiller les annonces et te résumer les nouvelles","Lister les documents manquants d'un dossier","Mettre en forme ton dossier"],
prep:["Analyser trois bilans","Simuler prix, prêt et remboursement","Préparer les questions au cédant"],
toi:["Rencontrer le cédant","Sentir l'équipe et l'atelier","Négocier et signer, avec avocat et expert-comptable"],
ask:["Voici trois bilans. Calcule l'EBE retraité et dis-moi ce qui ne colle pas.","Joue le banquier : attaque mon dossier de reprise.","Prépare 25 questions à poser au cédant, classées par risque."],
l:[
{id:'x1', t:"Ton projet et ta cible", o:"Savoir ce que tu cherches avant de visiter.",
x:`Une reprise prend souvent **9 à 18 mois**. Sans critères écrits, tu t'épuises à visiter n'importe quoi.
# Le tri en une page
- **Métier** : fabrication et pose de métallerie, pas de commerce.
- **Taille** : 5 à 20 salariés.
- **Lieu** : temps de route maximum.
- **Santé** : bénéficiaire 3 ans de suite.
- **Prix** : ton apport × 4 environ.
- **Interdits** : un client à plus de 30 %, un patron seul à savoir faire, une pollution, un procès.
# Reprise ou création ?
La reprise apporte tout de suite clients, équipe, machines et historique. Elle apporte aussi les **habitudes, les dettes et les problèmes cachés**.
# Le plus gros risque pour toi
**Ne pas être du métier.** Trois parades : un chef d'atelier solide qui reste, un cédant qui accompagne 3 à 6 mois, et du temps passé à l'atelier avant de signer.
# Quitter son emploi, ou pas
- **Congé pour création ou reprise** : jusqu'à 1 an, renouvelable 1 fois, avec 24 mois d'ancienneté en général. Non payé, mais **ton poste t'attend**.
- Possible aussi à **temps partiel**.
- **Démission pour projet de reprise** : chômage possible avec 1 300 jours travaillés sur 5 ans et un projet validé **avant** de démissionner.
N'écris pas ta lettre avant d'avoir le financement.`,
cas:"Un repreneur a visité 14 entreprises. Avec ses critères écrits, il en aurait écarté 9 au téléphone.",
ex:["Écris tes 5 critères non négociables et tes 3 interdits. Fais-le vraiment, avant de lire la suite.","Garde cette feuille. Si une entreprise en viole deux, tu passes. **L'envie fait oublier les critères**, c'est pour ça qu'on les écrit avant. Tu peux les noter dans l'onglet Dossier."],
ia:"Donne-lui tes critères : elle note chaque annonce sur 10 et explique pourquoi.",
q:[["Le congé pour création ou reprise d'entreprise permet surtout :",["D'être payé un an","De retrouver son emploi si ça ne marche pas","De toucher le chômage"],1,"Il n'est pas payé, mais le contrat est suspendu, pas rompu."],
["Pour avoir droit au chômage après une démission de reprise, il faut :",["Faire valider le projet avant de démissionner","Démissionner d'abord","Avoir 50 ans"],0,"L'ordre des étapes est essentiel."],
["Quand on n'est pas du métier, la meilleure protection :",["Un cédant qui part vite","Un chef d'atelier solide qui reste","Un beau site internet"],1,"Et un accompagnement du cédant."]]},
{id:'x2', t:"Trouver l'entreprise", o:"Accéder aux annonces et surtout au marché caché.",
x:`# Le marché visible
Bourse de la transmission de Bpifrance, Transentreprise (CCI et CMA), Fusacq, notaires. Beaucoup de candidats, des dossiers parfois anciens.
# Le marché caché
C'est là que se vendent beaucoup de bonnes affaires, sans annonce.
- **Experts-comptables** et avocats locaux : ils savent qui veut partir.
- **CRA** (Cédants et repreneurs d'affaires) : réseau d'anciens patrons.
- **CCI et CMA** du Loiret, réseaux Initiative et Réseau Entreprendre.
- **Fournisseurs** d'acier, galvaniseurs : ils connaissent tous les ateliers et savent qui paie.
- **L'approche directe** : dirigeants de plus de 55 ans, sans successeur connu.
# La lettre d'approche
Courte, manuscrite ou signée, sans parler de prix : qui tu es, ce que tu cherches, que tu veux **garder l'équipe et le savoir-faire**, que tout reste confidentiel. Puis tu appelles une semaine après.
# La première rencontre
Ne parle pas de prix. Demande : « Racontez-moi l'histoire de l'entreprise. » Un cédant ne vend pas seulement des machines, **il vend sa vie**. Il choisira souvent celui en qui il a confiance.
Signe l'**accord de confidentialité** et ne parle à aucun salarié.`,
cas:"Le repreneur de Bertin l'a rencontré grâce au galvaniseur, six mois avant qu'une annonce soit publiée. Il était seul sur l'affaire.",
ex:["Liste 10 personnes à appeler ce mois-ci pour dire que tu cherches une métallerie.","Exemples : ton banquier, 2 experts-comptables, 1 notaire, 2 fournisseurs d'acier, 1 galvaniseur, la CCI, le CRA, 1 patron que tu connais. Attention à ce que ça ne remonte pas à **ton employeur** : précise que c'est confidentiel."],
ia:"Elle surveille les sites et prépare une liste d'entreprises du secteur avec leurs données publiques. L'appel, c'est toi.",
q:[["Où trouver des affaires non publiées ?",["Dans les petites annonces","Auprès des experts-comptables et fournisseurs","Sur les réseaux sociaux uniquement"],1,"C'est le marché caché."],
["À la première rencontre, tu parles surtout :",["Du prix","De l'histoire de l'entreprise et du projet du cédant","De tes changements prévus"],1,"La confiance passe avant le prix."],
["Parler aux salariés avant l'accord du cédant :",["C'est une bonne idée","C'est à proscrire","C'est obligatoire"],1,"Tu romprais la confidentialité et la confiance."]]},
{id:'x3', t:"Passer l'entreprise au scanner", o:"Faire un diagnostic complet avant de parler prix.",
x:`Demande **3 à 5 ans** de documents. Regarde sept domaines.
| Domaine | Ce que tu cherches |
| Comptes | EBE, tendance, en-cours, dettes, engagements |
| Clients | Poids du premier, carnet signé, contrats |
| Équipe | Âges, salaires, compétences rares, litiges, usages |
| Machines | Âge, conformité, propriété ou crédit-bail |
| Locaux | Bail, loyer, durée restante, amiante, pollution |
| Juridique | Procès, contrats qui s'arrêtent au changement de patron |
| Sécurité | Document unique, accidents, vérifications |
# L'EBE retraité
L'EBE affiché n'est pas celui que tu auras. Corrige-le :
- le cédant se paie **trop peu** ? Enlève un vrai salaire de dirigeant ;
- le loyer est payé à lui-même en dessous du marché ? Corrige ;
- des dépenses personnelles passent dans la boîte ? Remets-les en plus ;
- une recette exceptionnelle ? Enlève-la.
Bertin affiche 90 000 € d'EBE. Mais il ne se coûte que 20 000 €. Un dirigeant normal coûte 60 000 €. **EBE retraité : 90 000 − 40 000 = 50 000 €.** Presque moitié moins.
# Les cinq questions qui dérangent
« Pourquoi vendez-vous ? Qui partirait avec vous ? Quel client vous inquiète ? Qu'est-ce que vous auriez dû faire depuis deux ans ? Qu'est-ce que je vais découvrir ? »`,
cas:"Sur le papier, l'entreprise gagne 10 %. Une fois le patron payé normalement, 5,6 %. Le prix n'est plus du tout le même.",
ex:["EBE affiché 120 000 €. Le cédant se coûte 30 000 € (normal : 65 000 €). Il loue ses murs à la société 12 000 € par an, alors que le marché est à 30 000 €. Il passe 8 000 € de dépenses personnelles. EBE retraité ?","120 000 − 35 000 (salaire) − 18 000 (loyer) + 8 000 (perso) = **75 000 €**."],
ia:"Envoie-lui les bilans : elle fait les retraitements et la liste des trous dans le dossier. Retire les noms avant, si l'accord de confidentialité l'impose.",
q:[["Le cédant se paie très peu. L'EBE affiché est :",["Trop flatteur","Trop bas","Exact"],0,"Tu devras te payer normalement."],
["Un bail commercial qui se termine dans 8 mois est :",["Sans importance","Un point à traiter avant de signer","Une bonne nouvelle"],1,"Sans locaux garantis, pas d'atelier."],
["Les dépenses personnelles passées dans la société :",["S'ajoutent à l'EBE retraité","Se déduisent de l'EBE retraité","Ne changent rien"],0,"Elles disparaîtront avec le nouveau patron."]]},
{id:'x4', t:"Combien ça vaut ?", o:"Estimer un prix et le défendre.",
x:`Le prix n'est pas un calcul, c'est un **accord**. Mais tu dois arriver avec tes chiffres.
# Méthode 1 : la rentabilité
**EBE retraité × un multiple**. Pour une petite entreprise de ce type, on voit souvent 3 à 5, selon la dépendance au patron, la qualité de l'équipe et le carnet.
Bertin : 50 000 × 4 = **200 000 €** de valeur d'entreprise.
# Passer au prix des parts
**Valeur − dettes bancaires + trésorerie** = 200 000 − 70 000 + 40 000 = **170 000 €**.
Attention : la trésorerie nécessaire au fonctionnement ne se paie pas en plus. À négocier.
# Méthode 2 : le patrimoine
Capitaux propres corrigés de la vraie valeur des machines et du stock. Bertin : 150 000 € au bilan, moins 8 000 € de stock mort, moins 28 000 € de plieuse à mettre en conformité = **114 000 €**.
# Méthode 3, la plus importante : ce que tu peux rembourser
Si l'entreprise ne peut pas payer l'emprunt, le prix est trop élevé. Même s'il est « juste ».
# Acheter quoi ?
| | Les parts de la société | Le fonds de commerce |
| Tu reprends | Tout, y compris le passé et les dettes | Clients, matériel, équipe, bail |
| Risque | Plus élevé, d'où la garantie de passif | Plus faible |
| Taxe pour l'acheteur | 3 % (SARL, après abattement) ou 0,1 % (SAS) | 0 %, 3 % puis 5 % par tranches |`,
cas:"M. Bertin veut 320 000 €, « parce que j'y ai mis ma vie ». Le repreneur montre trois calculs entre 114 000 et 200 000 €. On commence à parler.",
ex:["EBE retraité 75 000 €, multiple 4, dettes 90 000 €, trésorerie 30 000 €. Prix des parts ?","75 000 × 4 = 300 000. 300 000 − 90 000 + 30 000 = **240 000 €**. Essaie avec 3 puis 5 : de 165 000 à 315 000 €. **Le multiple, ça se négocie avec des arguments.**"],
ia:"Fais-lui calculer les trois méthodes et la fourchette. L'expert-comptable valide avant l'offre.",
q:[["Le prix des parts = valeur d'entreprise :",["+ dettes − trésorerie","− dettes + trésorerie","× 2"],1,"Tu reprends les dettes, et l'argent en caisse."],
["En achetant les parts, tu reprends :",["Seulement les clients","Aussi le passé et les dettes de la société","Rien des litiges"],1,"C'est pourquoi on demande une garantie de passif."],
["La limite la plus dure sur le prix :",["Ce que demande le cédant","Ce que l'entreprise peut rembourser","Le prix du voisin"],1,"Un prix juste mais impossible à rembourser te coule."]]},
{id:'x5', t:"Financer le rachat", o:"Bâtir un plan de financement qui tient.",
x:`# Le schéma courant
Tu crées une **holding**, une société qui emprunte et achète les parts. Puis l'entreprise lui verse des dividendes, et la holding rembourse la banque.
# Le plan de Bertin
| Besoins | | Ressources | |
| Prix des parts | 170 000 | Apport personnel | 50 000 |
| Frais, conseils, taxes | 15 000 | Prêt d'honneur | 30 000 |
| Coussin de trésorerie | 25 000 | Crédit vendeur | 20 000 |
| | | Banque sur 7 ans | 110 000 |
| **Total** | **210 000** | **Total** | **210 000** |
# Les ressources
- **Apport** : 20 à 30 % en général. Garde de quoi vivre 6 à 12 mois à côté.
- **Prêt d'honneur** (Initiative, Réseau Entreprendre, Bpifrance) : à taux zéro, sans garantie, prêté à toi.
- **Crédit vendeur** : le cédant est payé en partie plus tard. Excellent signe : **il croit à la suite**.
- **Banque** : sur 7 ans, avec si possible une garantie Bpifrance.
# Est-ce que ça passe ?
À rembourser chaque année : banque 18 300 + prêt d'honneur 6 000 + crédit vendeur 6 700 = **31 000 €**.
Ce que l'entreprise dégage : EBE retraité 50 000 − impôt 2 500 environ − ancien emprunt 14 000 = **33 500 €**.
Marge de sécurité : 2 500 €. **C'est trop tendu.** Un seul mauvais chantier et tu ne rembourses plus.
Il faut un prix plus bas, un crédit vendeur plus long, ou plus d'apport. La banque aime voir **1,3 à 1,5 fois** la somme à rembourser.`,
cas:"Le repreneur renégocie : 140 000 € au lieu de 170 000, et un crédit vendeur sur 5 ans. Les remboursements tombent à environ 23 000 €. Là, ça respire.",
ex:["Avec 23 000 € à rembourser et 33 500 € disponibles, quel est le ratio de couverture ? La banque sera-t-elle rassurée ?","33 500 ÷ 23 000 = **1,46**. Oui, on est dans la zone de confort. Avant la renégociation : 33 500 ÷ 31 000 = 1,08."],
ia:"Le calculateur de l'onglet Outils fait ce test. Demande ensuite à l'IA un scénario à −15 % d'activité.",
q:[["Un prêt d'honneur est :",["Prêté à l'entreprise avec intérêts","Prêté à toi, à taux zéro et sans garantie","Un don"],1,"Il renforce ton apport face à la banque."],
["Un cédant qui accepte un crédit vendeur :",["A des doutes","Montre qu'il croit à la suite","Est obligé par la loi"],1,"Il a intérêt à ce que tu réussisses."],
["Disponible 40 000 €, à rembourser 38 000 €. Ton avis ?",["C'est parfait","C'est trop tendu","Il faut acheter plus cher"],1,"Ratio de 1,05 : aucun droit à l'erreur."]]},
{id:'x6', t:"Monter le dossier", o:"Écrire le dossier de reprise qui convainc la banque.",
x:`15 à 25 pages, pas plus. Le banquier lit d'abord la **première page**, puis les chiffres, puis toi.
# Le plan
- **1. Résumé** : l'affaire, le prix, combien tu demandes, pourquoi ça marche.
- **2. Toi** : parcours, compétences, apport, et **comment tu combles tes manques**.
- **3. L'entreprise** : métier, équipe, clients, machines, histoire.
- **4. Le marché** : clients, concurrents, zone, tendances.
- **5. Le diagnostic** : forces, faiblesses, risques, sans rien cacher.
- **6. Ton projet** : ce que tu gardes, ce que tu changes, sur 3 ans.
- **7. Les comptes passés** et l'EBE retraité.
- **8. Le prévisionnel sur 3 ans** : résultat, trésorerie mois par mois la première année.
- **9. Le plan de financement**.
- **10. Annexes** : bilans, bail, lettre d'intention, CV du chef d'atelier.
# Trois scénarios
Normal, prudent (−15 %), catastrophe (perte du premier client). Montre que tu y as pensé et ce que tu ferais.
# Tourner une faiblesse en force
« Je ne suis pas soudeur » devient : « Le chef d'atelier s'engage sur 2 ans, le cédant reste 4 mois, j'ai suivi une formation de repreneur, et j’apporte des années de prévention et de qualité face à des clients industriels et publics. »
Va voir **3 banques au moins**, et soigne ta présentation orale : 10 minutes, sans lire.`,
cas:"Deux banques refusent, la troisième accepte. La différence : le conseiller avait déjà financé deux métalleries. Demande toujours si la banque connaît le secteur.",
ex:["Écris ton résumé en 8 lignes : qui, quoi, où, combien, pourquoi ça tient, ce que tu demandes.","Modèle : « Je reprends l'entreprise X, métallerie de 7 salariés à…, 900 k€ de ventes, bénéficiaire depuis 5 ans. Le dirigeant part en retraite et m'accompagne 4 mois. Prix : 140 k€. J'apporte 50 k€ et 30 k€ de prêt d'honneur. Je sollicite 80 k€ sur 7 ans. L'EBE retraité couvre les remboursements 1,4 fois. »"],
ia:"Elle rédige, met en page et joue le banquier. Mais apprends ton dossier par cœur : si tu ne sais pas expliquer un chiffre, il ne vaut rien.",
q:[["Que lit d'abord un banquier ?",["Les annexes","Le résumé d'une page","Le CV du comptable"],1,"Il doit donner envie de lire la suite."],
["Une faiblesse de ton profil :",["Se cache","Se présente avec sa solution","Annule le projet"],1,"Le banquier l'aura vue de toute façon."],
["Combien de scénarios présenter ?",["Un seul, optimiste","Trois, dont un mauvais","Aucun"],1,"Cela prouve que tu as mesuré les risques."]]},
{id:'x7', t:"Négocier et signer", o:"Connaître chaque étape et ses pièges.",
x:`# Les étapes
- **Accord de confidentialité**.
- **Lettre d'intention** : prix envisagé, calendrier, exclusivité de quelques semaines. Fais-la relire : mal écrite, elle peut t'engager.
- **Audits** : comptable, juridique, social, technique. Compte 5 000 à 15 000 €. **C'est ta meilleure assurance.**
- **Protocole d'accord** avec **conditions suspensives** : obtention du prêt, du bail, départ de tel litige. Si une condition manque, tu sors sans rien payer.
- **Information des salariés** par le cédant, au moins **1 mois avant** la vente dans une entreprise de moins de 50 salariés.
- **Signature** et paiement.
# La garantie d'actif et de passif
Si une dette d'avant la vente apparaît après (contrôle fiscal, prud'hommes, malfaçon), c'est le cédant qui paie. Négocie :
- la **durée** : souvent 3 ans ;
- le **plafond** : une bonne part du prix ;
- le **seuil** de déclenchement ;
- et surtout une **garantie de la garantie** : somme bloquée ou caution bancaire. Sans elle, le cédant peut avoir tout dépensé.
# Les autres clauses
- **Non-concurrence** : zone, durée, métier.
- **Accompagnement** : durée, jours par semaine, rémunération.
- **Complément de prix** : une partie payée seulement si les résultats suivent.
**Avocat spécialisé en cession, de ton côté, pas celui du vendeur.**`,
cas:"Huit mois après la vente, un ancien salarié gagne 14 000 € aux prud'hommes pour des faits antérieurs. Grâce à la garantie de passif, c'est M. Bertin qui paie.",
ex:["Le cédant refuse la garantie de passif : « Faites-moi confiance. » Tes options ?","Trois options : une **baisse de prix** qui paie le risque, une somme **bloquée chez l'avocat** pendant 2 à 3 ans, ou acheter **le fonds** plutôt que les parts. S'il refuse tout, demande-toi ce qu'il sait et que tu ne sais pas."],
ia:"Elle compare le projet de contrat à cette liste et te dit ce qui manque. L'avocat rédige.",
q:[["À quoi sert une condition suspensive ?",["À payer plus tard","À sortir sans pénalité si la condition n'est pas remplie","À baisser le prix"],1,"Par exemple si la banque refuse le prêt."],
["La garantie d'actif et de passif couvre :",["Les dettes nées avant la vente et découvertes après","Tes mauvaises décisions futures","La panne d'une machine neuve"],0,"À condition d'être bien rédigée et garantie."],
["Dans une entreprise de moins de 50 salariés, ils doivent être informés :",["Le jour de la vente","Au moins 1 mois avant","6 mois après"],1,"Le délai était de 2 mois avant l'été 2026."]]},
{id:'x8', t:"Les 100 premiers jours", o:"Prendre la barre sans casser ce qui marche.",
x:`**La règle : on écoute avant de changer.** Sauf pour la sécurité et la trésorerie.
# Jour 1
Parler à toute l'équipe, rassurer sur les contrats et les salaires. Déjeuner avec eux.
# Semaine 1
- Pouvoirs bancaires, assurances, codes, sauvegardes, contrats à ton nom.
- **Prévision de trésorerie à 13 semaines.**
- Danger grave à l'atelier ? Tu arrêtes et tu corriges.
# Mois 1
- **30 minutes seul à seul avec chacun** : ce qui marche, ce qui t'énerve, ce que tu ferais à ma place.
- Visite des 10 premiers clients et des 5 premiers fournisseurs avec le cédant.
- Coût horaire réel recalculé.
# Mois 2
- Prévu et réel sur tous les chantiers terminés.
- Une ou deux améliorations **visibles et demandées par l'équipe** : un aspirateur, un éclairage, un meilleur poste à souder.
- Relance de tous les devis et des impayés.
# Mois 3
- Plan à 1 an en 3 priorités, présenté à l'équipe.
- Rendez-vous banque : ce que tu as trouvé, où tu vas.
# Les erreurs classiques
Changer le logo avant de connaître les clients. Critiquer l'ancien patron. Promettre des augmentations. Vouloir prouver qu'on sait. **Couper le cédant trop tôt.**`,
cas:"Le repreneur demande à chacun une seule chose à améliorer. Six sur sept répondent : l'éclairage. Il coûte 1 900 €. Il gagne six mois de confiance.",
ex:["La première semaine, le chef d'atelier te dit : « Avec l'ancien, on ne remplissait pas de feuilles d'heures. » Tu réponds quoi ?","Tu ne l'imposes pas le premier jour, mais tu ne cèdes pas non plus : « Je comprends. J'en ai besoin pour savoir si mes devis sont justes et ne pas vous mettre la pression à tort. **Aide-moi à trouver la façon la plus simple** : on essaie trois semaines, et je vous montre ce que ça donne. »"],
ia:"Elle tient ton journal de bord dicté le soir et te ressort chaque vendredi les sujets qui reviennent.",
q:[["Le premier jour, l'équipe veut surtout savoir :",["Ton parcours complet","Si les emplois et les salaires continuent","Le nouveau logo"],1,"Rassure d'abord, raconte ensuite."],
["Que peux-tu changer tout de suite sans attendre ?",["Les horaires","Un danger grave pour la sécurité","Le nom de l'entreprise"],1,"Sécurité et trésorerie n'attendent pas."],
["Une bonne première amélioration est :",["Choisie avec l'équipe et visible","Chère et secrète","Imposée par mail"],0,"Elle prouve que tu écoutes."]]}
]});

window.DOSSIER = [
 ["Préparer", ["Mes critères et mes interdits sont écrits","Mon budget personnel est fait : apport, et 6 à 12 mois pour vivre","J'en ai parlé en famille","J'ai vérifié mes droits : congé de reprise, démission, chômage","J'ai vu un expert-comptable qui connaît la reprise","J'ai suivi une formation de repreneur (CCI, CMA ou CRA)","J'ai passé du temps dans un atelier de métallerie"]],
 ["Chercher", ["Je suis inscrit sur les sites d'annonces","J'ai prévenu 10 personnes du réseau, en confidentialité","J'ai envoyé mes lettres d'approche directe","J'ai rencontré au moins 3 cédants"]],
 ["Analyser", ["Accord de confidentialité signé","3 à 5 ans de bilans reçus","EBE retraité calculé","Clients : poids du premier vérifié","Équipe : âges, salaires, compétences clés connus","Machines et conformité vérifiées","Bail et locaux vérifiés","Assurances et sinistres sur 10 ans reçus","Document unique et accidents consultés"]],
 ["Financer", ["Trois estimations de prix faites","Plan de financement équilibré","Remboursements couverts au moins 1,3 fois","Dossier de reprise écrit","Prêt d'honneur demandé","Trois banques rencontrées"]],
 ["Signer", ["Avocat choisi, de mon côté","Lettre d'intention relue puis signée","Audits réalisés","Protocole avec conditions suspensives","Garantie de passif, et garantie de la garantie","Salariés informés par le cédant dans les délais","Accompagnement du cédant écrit","Assurances prêtes au jour de la signature"]]
];
