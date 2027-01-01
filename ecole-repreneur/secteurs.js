/* École du repreneur : « Choisir son secteur ». Juger et diriger une boîte d'un métier sans en être.
   Chargé après evaluation.js et exercices.js : ajoute leçons, points clés, corrections, calculs et mise en situation. */
{
const S = [];
const BL = 'Choisir son secteur';

S.push({id:'secteur', bloc:BL, t:'Choisir un secteur', d:"Comment juger un métier que tu ne connais pas, avant d'y mettre ton argent.",
seule:["Résumer les chiffres publics d'un secteur","Comparer dix annonces avec ta grille","Surveiller les nouvelles règles d'un métier"],
prep:["Noter un secteur avec tes critères","Préparer les questions pour un patron du métier"],
toi:["Passer du temps sur place","Sentir si ce métier te plaît vraiment","Choisir"],
ask:["Voici ma grille de 6 critères. Note ces cinq secteurs sur 5, et dis-moi où tu manques d'informations.","Quels changements de règles ou d'aides peuvent faire mal à ce métier d'ici 5 ans ?"],
l:[
{id:'h1', t:"Les 6 critères d'un bon secteur", o:"Comparer des métiers sans te laisser séduire par le produit.",
x:`On choisit souvent un métier parce que le produit est beau. Un repreneur choisit d'abord **un modèle qui tient sans lui au poste technique**.
| Critère | La question |
| Revenu qui revient | Les clients repaient-ils chaque année ? |
| Dépendance au patron | La boîte tourne-t-elle s'il part 3 semaines ? |
| Clients professionnels | Achètent-ils par obligation ou par envie ? |
| Barrière à l'entrée | Faut-il une certification, du matériel, une réputation ? |
| Main-d'œuvre | Trouve-t-on des gens formés autour d'ici ? |
| Avenir à 15 ans | Le besoin dépend-il d'une aide ou d'une mode ? |
Note chaque critère de 1 à 5. **Un secteur à 1 sur la dépendance au patron est éliminé**, même avec 5 partout ailleurs, si tu n'es pas du métier.
# Obligation, besoin, envie
- Ce qui est **obligatoire** (contrôle, entretien, mise aux normes) résiste aux crises.
- Ce qui répond à un **besoin** (réparer, remplacer) ralentit un peu.
- Ce qui répond à une **envie** (un bel escalier, une cuisine) s'arrête net.
# Ton avantage
Tu connais la prévention, les audits et les clients industriels. Un secteur où la sécurité fait vendre vaut plus **pour toi** que pour un autre repreneur.`,
cas:"Trois boîtes inventées vont te suivre ici : la métallerie **Bertin** (7 salariés, 900 000 € de ventes), la menuiserie **Vasseur** (12 salariés, 1 500 000 €) et les fermetures **Delorme** (14 salariés, 2 100 000 €).",
ex:["Une boîte de 4 salariés. Le patron fait tous les devis, règle la machine et connaît personnellement chaque client. Cite trois raisons de t'inquiéter si tu n'es pas du métier.","**Le savoir part avec lui** (machine, chiffrage), **les clients sont attachés à sa personne**, et **personne ne peut prendre le relais** dans une équipe de 4. Une boîte comme ça peut être très rentable pour un homme du métier, et un piège pour toi."],
ia:"Donne-lui ta grille et trois annonces : elle fait le premier tri. Elle ne connaît pas l'ambiance de l'atelier.",
q:[["Quel revenu résiste le mieux à une crise ?",["L'aménagement haut de gamme","L'entretien obligatoire","La construction neuve"],1,"Ce qui est imposé par la règle continue, même quand l'activité baisse."],
["Si tu n'es pas du métier, le critère éliminatoire est :",["Le logo","La dépendance au patron","La taille de l'atelier"],1,"Quand il part, la boîte doit continuer à tourner."],
["Un secteur qui dépend d'une aide publique :",["Est sans risque","Peut se retourner du jour au lendemain","Est interdit aux repreneurs"],1,"Une aide supprimée, et le carnet se vide."]]},
{id:'h2', t:"La bonne taille", o:"Savoir si la boîte peut payer les compétences que tu n'as pas.",
x:`# La réalité des chiffres
Dans la métallerie du bâtiment, un établissement qui emploie du monde compte en moyenne **7,4 salariés**. Dans la menuiserie et la charpente, **4,8**. Et 8 sur 10 ont moins de 10 salariés.
Autrement dit : **la plupart des boîtes à vendre sont trop petites pour toi**. Ce n'est pas un défaut de ta recherche, c'est le métier qui est comme ça.
# Pourquoi la taille compte
Si tu n'es pas du métier, il te faut **quelqu'un qui sait** : un chef d'atelier, un chargé d'affaires ou un responsable technique. Cette personne coûte 55 000 à 70 000 € par an, cotisations comprises.
- À 4 salariés, la boîte ne peut pas la payer.
- À 10 ou 12, elle est souvent **déjà là**.
- À 20, il y en a deux, et tu peux vraiment faire ton métier de patron.
# Le calcul à faire
Prends l'EBE retraité. **Enlève le coût du relais technique s'il n'existe pas.** Ce qui reste doit encore payer l'emprunt.
# Le relais existe ? Vérifie
Son âge, son salaire, son envie de rester, et s'il savait que la boîte est à vendre. **Rencontre-le avant de signer**, avec l'accord du cédant.`,
cas:"Chez Vasseur, le chargé d'affaires a 41 ans et fait déjà 80 % des devis. Il vaut plus que toutes les machines. Le repreneur lui propose 5 % des parts.",
ex:["Une menuiserie a un EBE retraité de 90 000 €. Il n'y a pas de responsable technique : tu dois en embaucher un à 62 000 € par an. Il te faut 30 000 € pour rembourser l'emprunt. Combien reste-t-il après l'embauche, et est-ce que ça passe ?","90 000 − 62 000 = **28 000 €**. **Non** : il manque 2 000 € rien que pour l'emprunt, avant l'impôt et sans aucune marge. Soit le prix baisse beaucoup, soit tu cherches plus grand."],
ia:"Elle refait ce calcul pour chaque annonce et écarte celles qui ne peuvent pas payer un relais.",
q:[["Une métallerie du bâtiment compte en moyenne :",["Environ 7 salariés","Environ 25 salariés","Environ 60 salariés"],0,"7,4 salariés, d'après les chiffres de la profession."],
["À partir de quelle taille le relais technique existe-t-il souvent ?",["3 salariés","10 à 12 salariés","200 salariés"],1,"En dessous, c'est presque toujours le patron."],
["Il n'y a pas de relais technique. Tu :",["Fais comme si de rien n'était","Retires son coût de l'EBE avant de calculer le prix","Apprends à souder en un mois"],1,"C'est une dépense certaine dès la première année."]]},
{id:'h3', t:"Enquêter sur un métier", o:"Te faire un avis solide en deux semaines.",
x:`# Ce que tu lis
- Les **ratios sectoriels de la Banque de France** : gratuits, par métier, avec la marge, le stock et l'endettement habituels.
- Les **notes de conjoncture** de la CAPEB et de la FFB.
- Les **comptes publiés** de 5 entreprises du métier, près de chez toi.
- Dix **annonces** de cession, pour voir les tailles et les prix.
# Ceux que tu rencontres
- **Trois patrons** du métier, un peu loin pour ne pas être concurrents. Ils parlent volontiers.
- **Deux fournisseurs** : ils savent qui paie, qui grandit, qui ferme.
- **Un client** type : pourquoi a-t-il choisi son prestataire ?
- **Un salarié** du métier : ce qui use, ce qui fait partir.
# Ce que tu fais
**Une journée entière en atelier et une journée de pose.** Tu verras le froid, le bruit, l'attente, l'ambiance. Si tu rentres en te disant « non », tu viens d'économiser deux ans.
# Les 5 questions à un patron
- « Qu'est-ce qui vous fait gagner de l'argent, vraiment ? »
- « Qu'est-ce qui vous en fait perdre ? »
- « Quel chantier refusez-vous ? »
- « Si vous rachetiez une boîte comme la vôtre, que regarderiez-vous en premier ? »
- « Ça ressemblera à quoi dans 10 ans ? »`,
cas:"Un repreneur passe une journée chez un fermeturier à 150 km. Il apprend que le vrai bénéfice vient de l'entretien, pas des portes neuves. Aucune annonce ne le disait.",
ex:["Tu as deux semaines pour te faire un avis sur un secteur. Cite cinq choses que tu fais.","Par exemple : lire les **ratios de la Banque de France** et les notes de conjoncture, appeler **trois patrons**, voir **deux fournisseurs**, parler à **un client**, passer **une journée en atelier** et une en pose, lire **dix annonces** et cinq bilans publiés."],
ia:"Elle fait toute la partie lecture en une heure et te prépare les questions. Les rencontres, c'est toi.",
q:[["Où trouver gratuitement les marges habituelles d'un métier ?",["À la Banque de France, par secteur","Nulle part","À la mairie"],0,"Les fascicules sectoriels sont publics."],
["Qui sait le mieux qui paie et qui ferme ?",["Les fournisseurs","Les voisins","Les journaux"],0,"Ils livrent tous les ateliers du coin."],
["Pourquoi passer une journée en atelier ?",["Pour apprendre le geste","Pour savoir si ce monde te convient","Pour faire peur au chef"],1,"Tu vas y passer dix ans."]]},
{id:'h4', t:"Quatre vrais dossiers du Loiret", o:"Comparer les entreprises inventées du cours à la réalité d'ici.",
x:`Ici, rien n'est inventé. Ce sont deux entreprises du Loiret qui publient leurs comptes, et deux annonces de vente relevées début janvier 2027. Les noms sont retirés.
# Deux entreprises en activité
| | Métallerie A | Menuiserie B |
| Salariés | 10 à 19 | 10 à 19 |
| Comptes clos en | sept. 2024 | déc. 2025 |
| Ventes | 1 518 000 € | 1 855 000 € |
| Résultat d'exploitation | 85 000 € | 58 000 € |
| Résultat net | 77 000 € | 18 000 € |
| Capitaux propres | 218 000 € | 143 000 € |
| Dettes | 210 000 € | 578 000 € |
| En banque | 93 000 € | 0 € |
**B vend plus que A, mais A est bien plus solide.** A dégage 5,6 % d'exploitation, B 3,1 %. Et en deux ans, B a perdu 13 % de ses ventes. Le chiffre d'affaires ne dit presque rien de la santé d'une boîte.
# Deux annonces de vente
| | Fermetures C | Tôlerie D |
| Ventes annoncées | 1 200 000 € | 650 000 € |
| Effectif | 7 salariés | 3, dont le patron |
| Prix demandé | 350 000 € | 200 000 € |
| Clients | Surtout particuliers | Industrie |
| EBE | Non donné | Non donné |
Dans la C, **c'est le patron qui prend les cotes et chiffre**. Dans la D, l'activité est limitée par le manque de gens qualifiés, et on y cherche un profil industriel **opérationnel**. Deux drapeaux rouges pour toi, avant même de parler du prix.
# Ce que ça t'apprend sur le cours
La métallerie Bertin affiche 10 % d'EBE : c'est **optimiste**. La métallerie A, bien réelle, est plutôt à 6 %. Garde ce repère en tête quand un cédant te promet mieux.`,
cas:"Pour comparer : Bertin est inventée, avec 7 salariés et 900 000 € de ventes. Sa taille est plausible, sa marge est un peu flatteuse, et son passage à 5,6 % après retraitement du salaire du patron la ramène dans la réalité.",
ex:["L'annonce C demande 350 000 € pour les parts et ne donne pas l'EBE. Avec un multiple de 4, et sans dette ni trésorerie connues, quel EBE retraité faudrait-il pour justifier ce prix ? Quel pourcentage des 1 200 000 € de ventes cela représente-t-il ?","350 000 ÷ 4 = **87 500 €**. 87 500 ÷ 1 200 000 = **7,3 %** des ventes, **après** avoir payé un vrai salaire de dirigeant. C'est possible, mais c'est mieux que la métallerie A. Première question au cédant : « Montrez-moi vos trois derniers bilans. »"],
ia:"Donne-lui le numéro SIREN d'une entreprise : elle cherche les comptes publiés et fait le tableau. Beaucoup de petites sociétés cachent leurs comptes : dans ce cas, seul le cédant peut te les donner.",
q:[["B vend plus que A. Laquelle est la plus solide ?",["A, avec plus de capitaux propres et moins de dettes","B, parce que ses ventes sont plus élevées","On ne peut pas comparer"],0,"A a 218 000 € en propre pour 210 000 € de dettes. B a 143 000 € pour 578 000 €."],
["Dans une annonce, l'EBE n'est pas indiqué. Tu :",["Penses que tout va bien","Demandes les trois derniers bilans","Fais une offre au prix demandé"],1,"Sans EBE, le prix ne veut rien dire."],
["Le patron de l'entreprise C prend les cotes et chiffre les chantiers. Pour toi, c'est :",["Un avantage","Un risque majeur s'il n'y a pas de relais","Sans importance"],1,"Le savoir qui fait gagner de l'argent part avec lui."]]}
]});

S.push({id:'metallerie', bloc:BL, t:'Reprendre une métallerie', d:"Le modèle, la visite et les pièges, vus par un repreneur.",
seule:["Calculer les ratios et les comparer au secteur","Lister les certificats et leurs dates de fin"],
prep:["La liste des questions au chef d'atelier","Le chiffrage des mises en conformité"],
toi:["La visite","La discussion avec le chef d'atelier","La négociation"],
ask:["Voici trois bilans d'une métallerie. Compare-les aux ratios de la Banque de France et dis-moi ce qui détonne.","Prépare 15 questions pour un chef d'atelier, sans montrer que je ne suis pas du métier."],
l:[
{id:'y1', t:"Comment elle gagne sa vie", o:"Reconnaître le type de métallerie que tu as devant toi.",
x:`Le même mot cache trois entreprises très différentes.
| Modèle | Clients | Ce qui compte |
| Bâtiment sur mesure | Promoteurs, architectes, particuliers | Chiffrage, pose, encaissement |
| Industrie et infrastructures | Usines, réseaux, collectivités | Sécurité, réactivité, habilitations |
| Sous-traitance de pièces | Autres industriels | Machines, délais, prix |
Pour toi, **le deuxième modèle est le plus intéressant** : clients réguliers, sensibles à la sécurité, moins liés à la construction neuve.
# Les repères
- Dans la fabrication de produits métalliques, la **valeur ajoutée** (ce qui reste après les achats) tourne autour de **43 %** des ventes. Une boîte sur quatre est sous 34 %.
- Dans les travaux spécialisés du bâtiment, ce que l'exploitation dégage tourne autour de **7 à 8 % des ventes**. Un quart des entreprises dépasse 12 %.
- L'activité artisanale en **menuiserie et serrurerie** a reculé en 2025, et encore au début de 2026.
# Les trois leviers du repreneur
- **Le mix** : remplacer un client à 4 % de marge par deux clients industriels.
- **Le chiffrage** : suivre prévu et réel, souvent jamais fait.
- **La facturation** : acomptes et situations de travaux.
Aucun des trois ne demande de savoir souder.`,
cas:"Bertin affiche 10 % d'EBE, mieux que la moyenne. Une fois le patron payé normalement, il tombe à 5,6 % : un peu en dessous. La comparaison n'a de sens qu'après retraitement.",
ex:["Métallerie A : 80 % de ventes à deux promoteurs, EBE 7 %. Métallerie B : 60 % de ventes à une vingtaine d'industriels qui reviennent chaque année, EBE 7 %. Même prix. Laquelle choisis-tu, et pourquoi ?","**La B.** À marge égale, ses clients sont **réguliers et nombreux**, alors que A dépend de **deux promoteurs** et de la construction neuve. Perdre un seul client coulerait A."],
ia:"Elle classe les ventes par type de client à partir de la liste des factures, et te montre le vrai modèle de la boîte.",
q:[["Pour ton profil, le modèle le plus porteur est :",["Le promoteur unique","L'industrie et les infrastructures","Le particulier à la pièce"],1,"Sécurité et régularité : deux points où tu es crédible."],
["Dans les travaux spécialisés, l'exploitation dégage en général :",["Autour de 7 à 8 % des ventes","Autour de 30 % des ventes","Rien"],0,"C'est la valeur centrale ; un quart fait plus de 12 %."],
["Quel levier d'amélioration ne demande pas d'être soudeur ?",["Régler le poste MAG","Suivre prévu et réel","Choisir l'électrode"],1,"C'est de la gestion, et c'est souvent là que se cache l'argent."]]},
{id:'y2', t:"Visiter sans être soudeur", o:"Lire un atelier en une heure.",
x:`# Ce que tes yeux doivent chercher
- **Des pièces finies qui dorment** : litige, erreur, ou client qui ne paie pas.
- **Les plans** : datés, avec un indice, ou gribouillés au dos d'un carton ?
- **Le sol et les passages** : ton œil de préventeur vaut de l'or ici.
- **L'air** : odeur et voile bleu, donc aspiration absente ou éteinte.
- **Les machines arrêtées** : en panne depuis quand ?
- **Le tableau de planning** : existe-t-il, est-il à jour ?
- **Le stock** : poussière sur les barres = argent mort.
- **Les visages** : est-ce qu'on te dit bonjour ?
# Les questions au chef d'atelier
- « Sur quoi vous perdez le plus de temps ? »
- « Quand un plan est faux, qui le voit ? »
- « Qui sait tout faire ici, et qui le remplace ? »
- « Si vous aviez 20 000 €, vous achèteriez quoi ? »
- « Qu'est-ce que vous refusez de fabriquer ? »
# La bonne posture
Ne fais pas semblant. **« Je ne suis pas soudeur, expliquez-moi »** ouvre toutes les portes. Un mot technique mal employé les ferme.
Viens **deux fois** : une visite officielle, et une un vendredi à 16 h.`,
cas:"Au fond de l'atelier Bertin, le repreneur compte six portails sous bâche. Trois viennent d'un litige de 2024. Le cédant avait parlé d'« un petit stock de sécurité ».",
ex:["Pendant la visite, tu vois : six portails finis sous une bâche, un voile bleu dans l'air, et des plans sans date. Que te dit chacun de ces trois signes ?","**Les portails** : litige, erreur ou client qui ne paie pas, donc de l'argent bloqué. **Le voile bleu** : pas de captage des fumées, donc un risque pour la santé et une mise en conformité à payer. **Les plans sans date** : risque de fabriquer sur une ancienne version, donc des reprises."],
ia:"Dicte ce que tu as vu en remontant dans la voiture : elle en fait un rapport et la liste de ce qu'il faut demander au cédant.",
q:[["Des pièces finies sous une bâche signifient souvent :",["Une bonne avance","Un litige ou une erreur","Une promotion"],1,"Une pièce finie devrait être posée et facturée."],
["Devant le chef d'atelier, le mieux est de :",["Utiliser des mots techniques","Dire que tu n'es pas soudeur et demander","Ne rien dire"],1,"La franchise crée la confiance, et il t'apprendra plus."],
["Pourquoi revenir un vendredi après-midi ?",["Pour voir la réalité, sans mise en scène","Pour l'apéritif","C'est obligatoire"],0,"La première visite est toujours préparée."]]},
{id:'y3', t:"Les pièges à l'achat", o:"Chiffrer ce que le cédant ne dit pas.",
x:`# Les papiers qui valent cher
- **Certificat EN 1090** : au nom de la société, en cours de validité ? Qui en est le responsable, et reste-t-il ?
- **Qualifications des soudeurs** : dates de fin.
- **Décennale** : activités déclarées, sinistres sur 10 ans.
- **Notes de calcul** des ouvrages porteurs.
# Ce qui peut exploser après
- Des **garde-corps** posés sur des plans types d'avant la norme révisée.
- Une **malfaçon** sur une structure : 10 ans de garantie, et c'est la société que tu achètes.
- Une **cabine de peinture** ou des bains : autorisations et pollution du sol à vérifier.
# Les machines
Toutes doivent être conformes, même anciennes. À partir du **20 janvier 2027**, un nouveau règlement européen s'applique aux machines neuves. Une machine ancienne que l'on **transforme de façon importante** peut aussi y être soumise.
# La méthode
Chaque défaut trouvé a un prix. Tu l'écris, tu le fais chiffrer, et tu le **déduis**. Ne dis pas « c'est trop cher », dis « voici la liste ».`,
cas:"Liste remise à M. Bertin : ventilation 25 000 €, plieuse 28 000 €, stock mort 8 000 €. Il conteste un peu, puis baisse de 45 000 €.",
ex:["EBE retraité 70 000 €, multiple 4. Tu as trouvé : ventilation 25 000 €, plieuse 28 000 €, stock mort 12 000 €. Quelle valeur proposes-tu ?","70 000 × 4 = 280 000. Moins 25 000, 28 000 et 12 000 = **215 000 €**, avant de tenir compte des dettes et de la trésorerie. Chaque ligne s'appuie sur un devis."],
ia:"Elle tient la liste des défauts, leur coût et la pièce qui le prouve. C'est ta feuille de négociation.",
q:[["Un défaut trouvé pendant l'audit :",["Se tait par politesse","Se chiffre et se déduit","Annule toujours l'achat"],1,"Une liste chiffrée vaut mieux qu'une impression."],
["En achetant les parts, la garantie décennale des anciens ouvrages :",["Disparaît","Reste à la charge de la société que tu achètes","Passe au client"],1,"D'où la garantie de passif et les attestations des 10 dernières années."],
["Le certificat EN 1090 dépend aussi :",["De la personne responsable du contrôle","De la couleur des portails","Du code postal"],0,"Si elle part, il faut la remplacer."]]}
]});

S.push({id:'menuiserie', bloc:BL, t:'Reprendre une menuiserie', d:"Trois métiers sous un même nom, et pas les mêmes risques.",
seule:["Séparer les ventes par activité à partir des factures","Suivre les changements d'aides à la rénovation"],
prep:["L'analyse des acomptes et de la vraie trésorerie","Les questions sur les qualifications"],
toi:["Voir l'atelier et un chantier","Décider si tu crois au marché"],
ask:["Sépare ces factures entre fabrication, pose de fenêtres achetées et agencement, avec la marge de chacune.","Quelles aides à la rénovation ont changé depuis un an, et quel effet sur un poseur de fenêtres ?"],
l:[
{id:'w1', t:"Comment elle gagne sa vie", o:"Distinguer fabriquer, poser et agencer.",
x:`| Modèle | Ce qu'on vend | Le risque principal |
| Fabrication en atelier | Escaliers, portes, mobilier | Dépend du savoir-faire de quelques personnes |
| Pose de fenêtres achetées | Un produit d'usine et une pose | Dépend des aides et du prix d'achat |
| Agencement | Magasins, bureaux, hôtels | Gros clients, délais serrés |
# Ce qui change par rapport au métal
- On achète davantage : dans le travail du bois, la valeur ajoutée tourne autour de **33 %** des ventes, contre 43 % dans le métal. **Une petite erreur d'achat coûte donc plus cher.**
- Les boîtes sont **plus petites** : 4,8 salariés en moyenne.
- Il y a beaucoup d'artisans seuls, donc une concurrence forte sur les prix.
# Le marché
Les ventes de fenêtres ont baissé d'environ 9 % en 2024, et l'activité des menuiseries a encore reculé en 2025. Les **aides publiques** pour changer seulement ses fenêtres se sont beaucoup réduites. Vérifie toujours la règle du moment avant de croire un prévisionnel.
# Où est la valeur ?
Dans l'**agencement** pour des clients réguliers et dans la **rénovation de bâtiments publics** : écoles, mairies, hôpitaux. C'est du sur-mesure, avec des exigences de sécurité incendie et d'accessibilité.`,
cas:"Vasseur : 1 500 000 € de ventes, EBE 90 000 €, soit 6 %. 70 % des ventes viennent de la pose de fenêtres chez des particuliers.",
ex:["Chez Vasseur, 70 % des 1 500 000 € de ventes viennent des fenêtres. Cette activité baisse de 30 %. Combien de ventes perdues ? Et que ferais-tu pour réduire ce risque ?","1 500 000 × 70 % × 30 % = **315 000 €** de ventes perdues. Avec 6 % d'EBE, la boîte passe en perte. Pour réduire le risque : développer l'**agencement**, les **bâtiments publics** et les **professionnels**, et payer un prix qui tient compte de cette dépendance."],
ia:"Elle sépare les ventes par activité et simule une baisse de chacune.",
q:[["La pose de fenêtres achetées dépend surtout :",["Des aides et du prix d'achat","De la qualité du bois massif","Des marchés agricoles"],0,"Le produit vient d'une usine, et le client compare."],
["Par rapport au métal, la menuiserie :",["Garde une part plus faible après achats","N'achète presque rien","Gagne deux fois plus"],0,"Environ 33 % contre 43 % des ventes."],
["Où chercher des clients plus réguliers ?",["Les particuliers pressés","L'agencement et les bâtiments publics","Les foires"],1,"Ils reviennent, et jugent sur autre chose que le prix."]]},
{id:'w2', t:"Visiter et questionner", o:"Repérer les bons signes, et le risque que tout le monde minimise.",
x:`# Le sujet numéro un : la poussière
Les poussières de bois sont **cancérogènes**. La limite est de **1 mg par m³ d'air** sur 8 heures, et un organisme accrédité doit la contrôler **au moins une fois par an**. Beaucoup de petits ateliers ne le font pas. Pour toi, c'est un test immédiat du sérieux du patron, et un argument de négociation.
# Ce que tu regardes
- L'**aspiration** : branchée sur chaque machine, entretenue, vérifiée ?
- La poussière **sur les poutres** : risque d'incendie et d'explosion.
- Les **protections** des scies et des toupies.
- Le **stock** : panneaux à plat, au sec, ou gondolés ?
- Une **machine à commande numérique** : qui sait la programmer ?
- Les **chutes** : triées ou en tas ?
# Les questions
- « Montrez-moi le dernier rapport de mesure des poussières. »
- « Quelle part fabriquez-vous, et quelle part achetez-vous toute faite ? »
- « Qui fait les plans et les programmes ? »
- « Combien de retours après pose le mois dernier ? »
- « Qui prend les cotes ? » Une fenêtre fausse se paie deux fois.`,
cas:"Chez Vasseur, pas de mesure de poussières depuis 2019. Devis de mise à niveau : 34 000 €. Le prix baisse d'autant.",
ex:["Le cédant te dit : « On a une aspiration, pour les poussières c'est bon. » Qu'est-ce que tu lui demandes de te montrer ?","Le **dernier rapport de mesure** par un organisme accrédité, qui doit dater de moins d'un an, et la **vérification de l'installation d'aspiration**. Tu peux ajouter le document unique et le suivi médical des salariés exposés. Avoir une aspiration ne prouve pas qu'elle suffit."],
ia:"Elle compare ce que le cédant t'a donné avec la liste des documents obligatoires et te dit ce qui manque.",
q:[["La limite d'exposition aux poussières de bois est de :",["1 mg par m³","50 mg par m³","Il n'y en a pas"],0,"En moyenne sur 8 heures."],
["Le contrôle de cette limite se fait :",["Au moins une fois par an","Tous les 10 ans","Seulement après un accident"],0,"Par un organisme accrédité."],
["De la poussière épaisse sur les poutres indique :",["Un atelier ancien, sans plus","Un risque de santé, d'incendie et d'explosion","Une bonne isolation"],1,"Et une aspiration insuffisante."]]},
{id:'w3', t:"Les pièges à l'achat", o:"Voir ce qui peut disparaître avec le cédant.",
x:`# La fausse trésorerie
Les particuliers versent de gros acomptes. La banque a l'air pleine, mais **cet argent n'est pas gagné** : il faut encore acheter et poser. Retire toujours les acomptes de la trésorerie avant de parler prix.
# Les qualifications
Pour que le client touche des aides, l'entreprise doit être **RGE**. Cette qualification repose sur une **personne formée**, le référent technique. Si c'est le cédant et qu'il part, tu peux la perdre.
# Le service après-vente
- Une fenêtre qui fuit, un vitrage embué : **jusqu'à 10 ans** de réclamations.
- Demande la liste des retours des deux dernières années, avec leur coût.
- Le fournisseur de fenêtres existe-t-il encore ? S'il a fermé, les garanties produit sont pour toi.
# Les commerciaux
Si les ventes reposent sur un commercial payé à la commission, rencontre-le. **S'il part, il part avec les clients.**
# Les stocks
Une fenêtre sur mesure fabriquée avec une mauvaise cote ne vaut rien. Elle est pourtant souvent comptée au prix d'achat.`,
cas:"Le compte en banque de Vasseur affiche 150 000 €, dont 120 000 € d'acomptes de clients pas encore servis.",
ex:["Le compte en banque affiche 150 000 €, et les clients ont versé 120 000 € d'acomptes pour des chantiers pas commencés. De quelle trésorerie tiens-tu compte dans le prix, et pourquoi ?","**30 000 €** seulement. Les 120 000 € sont une **dette** envers les clients : il faudra acheter les fenêtres et payer la pose avec. Les compter dans le prix, ce serait payer deux fois."],
ia:"Elle rapproche la liste des acomptes et celle des chantiers, et calcule la trésorerie vraiment disponible.",
q:[["Un acompte client dans la banque est :",["Un bénéfice","Une dette tant que le travail n'est pas fait","Un cadeau"],1,"Il servira à payer la matière et la pose."],
["La qualification RGE peut se perdre si :",["Le référent technique part","On change de camion","On repeint l'atelier"],0,"Elle repose sur une personne formée."],
["Le fournisseur des fenêtres posées a fermé. La conséquence :",["Aucune","Les garanties produit risquent de retomber sur toi","Le client est remboursé par l'État"],1,"Tu restes le seul interlocuteur du client."]]}
]});

S.push({id:'fermetures', bloc:BL, t:'Reprendre un fermeturier', d:"Portes, portails, rideaux métalliques : le neuf fait le volume, l'entretien fait la valeur.",
seule:["Planifier les visites d'entretien et les tournées","Éditer rapports, relances et renouvellements","Alerter sur les contrats qui arrivent à échéance"],
prep:["L'analyse du parc de contrats","Le calcul du nombre de techniciens"],
toi:["Rencontrer les techniciens","Négocier les gros contrats","Organiser l'astreinte"],
ask:["Voici la liste des contrats d'entretien. Combien ont été perdus chaque année, et pourquoi ?","Organise les visites semestrielles de ces 800 sites en tournées."],
l:[
{id:'f1', t:"Comment il gagne sa vie", o:"Comprendre pourquoi l'entretien vaut plus cher que le neuf.",
x:`Deux métiers dans une seule boîte.
| | Neuf | Entretien et dépannage |
| Vente | Un coup | Chaque année |
| Marge | Faible, prix comparé | Meilleure |
| Dépend de | La construction | Du parc déjà posé |
| Le client achète | Un prix | Une tranquillité |
# L'obligation qui change tout
Sur les lieux de travail, les portes et portails automatiques **doivent être entretenus et vérifiés au moins tous les six mois**, avec un contrat écrit si c'est une entreprise extérieure, et un livret d'entretien. C'est le chef d'établissement qui risque gros en cas d'accident.
Ton profil de préventeur est **un vrai argument de vente** ici.
# Le chiffre à demander en premier
**Le nombre de contrats d'entretien, leur prix moyen et le taux de perte par an.** Un parc de contrats fidèle se paie plus cher, et c'est normal.
# Le modèle idéal
Le neuf alimente le parc : chaque porte vendue doit partir avec son contrat. Si seulement une sur trois le fait, tu viens de trouver ta première amélioration.`,
cas:"Delorme : 2 100 000 € de ventes, dont 600 000 € d'entretien et de dépannage. EBE 200 000 €, soit 9,5 %. L'entretien pèse 29 % des ventes et plus de la moitié du bénéfice.",
ex:["Un fermeturier a 800 contrats à 320 € par an et en perd 12 % chaque année. Combien rapportent les contrats par an, et combien faut-il en signer chaque année pour ne pas reculer ?","800 × 320 = **256 000 €** par an. 12 % de 800 = **96 contrats** à signer chaque année, juste pour rester au même niveau. Réduire les pertes coûte moins cher que signer."],
ia:"C'est le secteur où elle t'aide le plus : tournées, rapports, renouvellements et relances se répètent à l'identique.",
q:[["Sur un lieu de travail, une porte automatique se vérifie au moins :",["Tous les 6 mois","Tous les 5 ans","Jamais"],0,"Avec un livret d'entretien tenu à jour."],
["Le premier chiffre à demander :",["La couleur la plus vendue","Le nombre de contrats et le taux de perte","L'âge du patron"],1,"C'est la partie solide de la valeur."],
["Une porte neuve vendue sans contrat d'entretien :",["C'est parfait","C'est une occasion manquée","C'est illégal"],1,"Le client devra de toute façon la faire entretenir."]]},
{id:'f2', t:"L'organisation au quotidien", o:"Piloter des techniciens, des tournées et des urgences.",
x:`Ici, l'usine est dans les camions. **Ce que tu pilotes, c'est du temps de trajet.**
# Les quatre chiffres
- **Visites par jour et par technicien** : compte 4 à 6 selon les distances, à vérifier avec leurs vrais plannings.
- **Réglé du premier coup** : en dessous de 75 %, il manque des pièces dans les véhicules ou du diagnostic au téléphone.
- **Délai de dépannage** : c'est ce que le client retient.
- **Heures facturées ÷ heures payées**.
# Calculer le nombre de techniciens
Un technicien fait environ 5 visites par jour, 200 jours par an : **1 000 visites**. Un contrat demande 2 visites : il peut donc suivre **500 contrats**, sans dépannage. En vrai, compte un tiers de moins.
# L'astreinte
Nuits et week-ends : elle fait gagner des clients et perdre des salariés. Elle doit être **écrite, payée, tournante**, avec un repos respecté. Regarde l'accord existant avant d'acheter : une astreinte non déclarée est une dette cachée.
# Trouver des techniciens
Un profil mécanique et électrique, rare. La solution qui marche : **former en interne** un jeune avec un ancien pendant 6 mois.
# La sécurité
Travail en hauteur, électricité, ressorts sous tension, circulation d'engins : ton domaine.`,
cas:"Chez Delorme, trois techniciens font 3 visites par jour parce que les tournées suivent l'ordre des appels. Regroupées par secteur : 5 par jour, sans embauche.",
ex:["Un technicien fait 5 visites par jour, 200 jours par an. Chaque contrat demande 2 visites par an. Combien de contrats peut-il suivre, et combien de techniciens faut-il pour 800 contrats ?","5 × 200 = 1 000 visites, ÷ 2 = **500 contrats**. 800 ÷ 500 = **1,6 technicien**, sans compter les dépannages. Il en faut donc au moins 2, et plutôt 3 avec les urgences."],
ia:"Optimisation des tournées, rapport dicté sur place, commande de la pièce : presque tout s'automatise. Le diagnostic reste au technicien.",
q:[["Dans ce métier, ce qui coûte sans rapporter, c'est surtout :",["Le trajet","Le café","La peinture"],0,"D'où l'importance des tournées par secteur."],
["Beaucoup d'interventions en deux passages signifient :",["Des clients difficiles","Des pièces manquantes ou un mauvais diagnostic","Trop de techniciens"],1,"Le deuxième trajet n'est presque jamais facturé."],
["Une astreinte jamais écrite ni payée est :",["Un avantage","Une dette cachée","Sans importance"],1,"Les salariés peuvent la réclamer, et c'est toi qui paieras."]]},
{id:'f3', t:"Les pièges à l'achat", o:"Vérifier que la valeur existe vraiment.",
x:`# Le parc de contrats
Demande la liste complète : client, date, prix, durée, reconduction, dernière visite. Puis vérifie :
- **Les visites ont-elles été faites ?** Un contrat payé sans visite est une bombe.
- **Un seul client** possède-t-il 200 des 800 sites ?
- **La clause de changement de patron** : le client peut-il partir ?
- Si tu achètes le **fonds** et pas les parts, chaque contrat doit en principe être **repris avec l'accord du client**.
# La responsabilité
Un portail qui tombe peut tuer. En cas d'accident, on te demandera **le contrat, le livret d'entretien, les rapports de visite et les défauts signalés par écrit**. Un technicien qui voit un danger doit l'écrire, et conseiller la mise hors service.
# Les règles sur le produit
Un portail motorisé est une **machine** : marquage CE, déclaration, notice. La norme produit est l'**EN 13241**. Celui qui **motorise un portail existant** devient en quelque sorte fabricant. Le nouveau règlement européen sur les machines s'applique à partir du **20 janvier 2027** : demande au cédant ce qu'il a prévu.
# Le fournisseur
Beaucoup de fermeturiers vendent une ou deux marques. Le contrat de distribution **survit-il à la vente** ?`,
cas:"Sur les 800 contrats de Delorme, l'audit montre que 90 sites n'ont pas été visités depuis un an. Le prix baisse, et ces 90 visites sont faites dans les 60 jours.",
ex:["Un portail entretenu par ta société blesse quelqu'un chez un client. Quels documents dois-tu pouvoir sortir dans l'heure ?","**Le contrat d'entretien**, **le livret d'entretien**, **les rapports de visite** datés, et **les défauts signalés par écrit** au client avec ta recommandation. Sans ces papiers, tu ne peux pas prouver que tu as fait ton travail."],
ia:"Elle vérifie les 800 contrats un par un : visite en retard, rapport manquant, échéance. Un humain y passerait trois semaines.",
q:[["Des contrats payés sans visite réalisée :",["Sont une bonne affaire","Sont un risque grave","Ne regardent pas l'acheteur"],1,"En cas d'accident, tu n'as aucune preuve d'entretien."],
["Un technicien voit un portail dangereux. Il doit :",["Le dire à l'oral","Le signaler par écrit et conseiller l'arrêt","Attendre la prochaine visite"],1,"Seul l'écrit te protège, et protège les gens."],
["Motoriser un portail existant :",["N'engage à rien","Donne des obligations de fabricant","Est réservé aux particuliers"],1,"L'ensemble devient une machine, avec marquage et notice."]]}
]});

window.COURS.splice(window.COURS.findIndex(m => m.id === 'reprise'), 0, ...S);

Object.assign(window.CLES, {
h1:["Un modèle qui tourne sans le patron au poste technique","Obligation, besoin, envie : pas la même résistance","Mon avantage : la sécurité et les clients industriels"],
h2:["La plupart de ces boîtes sont trop petites pour un non-spécialiste","Il faut un relais technique qui reste","Son coût se retire de l'EBE s'il n'existe pas"],
h3:["Les ratios de la Banque de France","Patrons, fournisseurs, client, salarié","Une journée en atelier et une en pose"],
h4:["Le chiffre d'affaires ne dit pas si une boîte est solide","Une vraie métallerie d'ici tourne autour de 6 %","Pas d'EBE dans l'annonce : je demande trois bilans"],
y1:["Trois modèles : bâtiment, industrie, sous-traitance","Comparer au secteur après retraitement","Mix, chiffrage, facturation : des leviers sans souder"],
y2:["Pièces qui dorment, air, plans, planning","Dire franchement que je ne suis pas soudeur","Revenir une deuxième fois"],
y3:["Certificats, qualifications, décennale","Le passé de la société vient avec les parts","Chaque défaut se chiffre et se déduit"],
w1:["Fabriquer, poser, agencer : trois risques","On garde moins après les achats que dans le métal","Attention à la dépendance aux aides"],
w2:["Poussières de bois : 1 mg/m³, contrôle annuel","Demander le rapport, pas une parole","Qui prend les cotes et qui programme"],
w3:["Retirer les acomptes de la trésorerie","Le référent RGE peut partir avec le cédant","Dix ans de réclamations possibles"],
f1:["Le neuf fait le volume, l'entretien la valeur","Vérification au moins tous les 6 mois au travail","Nombre de contrats et taux de perte"],
f2:["On pilote du temps de trajet","Réglé du premier coup","Une astreinte écrite, payée, tournante"],
f3:["Vérifier que les visites sont faites","Contrat, livret, rapports, défauts par écrit","Motoriser un portail donne des obligations de fabricant"]
});
Object.assign(window.EXOS, {
h1:[["Trois raisons différentes ?",{min:3,de:[/savoir|competen|technique|machine|regle|metier/,/client|relation|carnet|contact/,/devis|chiffr|prix/,/relais|remplac|personne|seul|equipe|trop petit|petite|taille|4 salari/,/\bpart\b|depart|parti|retraite|depend/]}]],
h2:[["Combien reste-t-il après l'embauche ?",28000],["Est-ce que ça passe ?",/\bnon\b|pas assez|insuffis|ne passe pas|passe pas|manque|impossible|trop juste|\b2 ?000\b/]],
h3:[["Cinq actions différentes ?",{min:5,de:[/banque de france|ratio|statisti|chiffre|insee|etude/,/conjoncture|capeb|\bffb\b|syndicat|federation/,/patron|dirigeant|chef d.?entreprise|entrepreneur/,/fournisseur/,/client/,/salari|ouvrier|technicien/,/atelier|visite|immersion|journee|stage/,/\bpose\b|chantier/,/annonce/,/bilan|comptes/,/internet|lire|article|recherche/,/comptable|banquier|\bcci\b|\bcma\b|\bcra\b/]}]],
h4:[["Quel EBE justifie ce prix ?",87500],["Quel pourcentage des ventes ?",7.3]],
y1:[["Laquelle ?",/\bb\b|deuxieme|seconde/],["Pourquoi ?",/regul|revien|recurr|nombreu|vingt|\b20\b|diversif|depend|deux promoteurs|2 promoteurs|promoteur|neuf|risque|industriel/]],
y2:[["Les portails sous la bâche ?",/litige|erreur|paie|paye|impaye|invendu|bloqu|dort|mauvais|refus|argent/],["Le voile bleu ?",/fumee|aspir|ventil|captage|sante|cancer|conformit|danger|extraction/],["Les plans sans date ?",/ancien|version|indice|erreur|refaire|repris|faux|fausse|trompe|organis|suivi/]],
y3:[["Quelle valeur, une fois tout déduit ?",215000]],
w1:[["Combien de ventes perdues ?",315000],["Comment réduire le risque ?",/agencement|public|professionnel|diversif|ecole|mairie|autre|industri|fabrication|escalier|prix|entretien/]],
w2:[["Quel document sur les poussières ?",/rapport|mesure|controle|analyse|prelevement|organisme/],["Et sur l'installation elle-même ?",/verif|entretien|maintenance|installation|debit|document unique|duerp?|suivi medical|filtre|moins d.?un an|annuel|tous les ans/]],
w3:[["Quel montant ?",30000],["Pourquoi pas tout ?",/dette|acompte|pas (encore )?(fait|commence|gagne|realise)|client|acheter|poser|deux fois|livr/]],
f1:[["Combien rapportent les contrats par an ?",256000],["Combien en signer chaque année ?",96]],
f2:[["Combien de contrats par technicien ?",500],["Combien de techniciens pour 800 contrats ?",[1.6,2,3]]],
f3:[["Trois documents au moins ?",{min:3,de:[/contrat/,/livret|carnet|dossier/,/rapport|compte rendu|fiche|visite/,/defaut|signal|anomalie|recommand|alerte|courrier|mail|ecrit/,/notice|\bce\b|declaration|conformit/]}]]
});

const R = (a, b, p = 1) => Math.round((a + Math.random() * (b - a)) / p) * p, e = n => Math.round(n).toLocaleString('fr-FR') + ' €';
window.CALCULS.push(
{id:'relais', m:'secteur', t:'Payer un relais technique', g(){ const E = R(80, 160, 5) * 1000, c = R(55, 70) * 1000, b = R(20, 45, 5) * 1000, r = E - c - b;
 return {q:`EBE retraité ${e(E)}. Il faut embaucher un responsable technique à ${e(c)} par an, et rembourser ${e(b)} d'emprunt par an. Que reste-t-il avant impôt ? (négatif si ça ne passe pas)`, r, u:'€', t:.005, a:'Retire d’abord le salaire du relais, puis l’emprunt.', f:[[E - b, 'Tu as oublié le responsable technique.'], [E - c, 'Il reste encore l’emprunt à rembourser.']], c:`${e(E)} − ${e(c)} − ${e(b)} = **${e(r)}**. ${r < 0 ? 'Ça ne passe pas : trop petit ou trop cher.' : r < 20000 ? 'Très tendu.' : 'Ça passe, avec un peu de marge.'}`}; }},
{id:'decote', m:'metallerie', t:'Valeur après les défauts', g(){ const E = R(50, 120, 5) * 1000, k = R(3, 5), a = R(10, 30, 5) * 1000, b = R(10, 40, 5) * 1000, s = R(4, 15) * 1000, r = E * k - a - b - s;
 return {q:`EBE retraité ${e(E)}, multiple ${k}. Défauts trouvés : ventilation ${e(a)}, machine à remplacer ${e(b)}, stock mort ${e(s)}. Quelle valeur proposes-tu ?`, r, u:'€', t:.005, a:'Valeur d’abord, puis retire chaque défaut.', f:[[E * k, 'Tu as oublié de déduire les défauts.'], [E * k - a - b, 'Tu as oublié le stock mort.'], [(E - a - b - s) * k, 'Ce sont des dépenses faites une seule fois : on les retire de la valeur, pas de l’EBE de chaque année.']], c:`${e(E)} × ${k} = ${e(E * k)}. − ${e(a)} − ${e(b)} − ${e(s)} = **${e(r)}**.`}; }},
{id:'vraie', m:'menuiserie', t:'La vraie trésorerie', g(){ const b = R(80, 220, 10) * 1000, a = R(40, 120, 10) * 1000, t = R(5, 25, 5) * 1000, r = b - a - t;
 return {q:`La banque affiche ${e(b)}. Il y a ${e(a)} d'acomptes pour des chantiers pas commencés, et ${e(t)} de TVA à payer le mois prochain. Quelle est la trésorerie vraiment disponible ? (négative si besoin)`, r, u:'€', t:.005, a:'Qu’est-ce qui, dans cette banque, appartient déjà à quelqu’un d’autre ?', f:[[b - a, 'Tu as oublié la TVA.'], [b - t, 'Tu as oublié les acomptes des clients.'], [b, 'C’est le solde affiché, pas ce qui est à l’entreprise.']], c:`${e(b)} − ${e(a)} − ${e(t)} = **${e(r)}**.`}; }},
{id:'contrats', m:'fermetures', t:'Techniciens pour un parc', g(){ const n = R(300, 1500, 100), v = R(4, 6), j = [190, 200, 210][R(0, 2)], r = n * 2 / (v * j);
 return {q:`${n} contrats, 2 visites par an chacun. Un technicien fait ${v} visites par jour, ${j} jours par an. Combien de techniciens faut-il, sans les dépannages ? (avec une décimale)`, r, u:'techniciens', t:.04, a:'Compte d’abord toutes les visites de l’année.', f:[[n / (v * j), 'Chaque contrat demande 2 visites, pas une.']], c:`${n} × 2 = ${n * 2} visites. ÷ ${v * j} = **${r.toFixed(1).replace('.', ',')}**. On arrondit au-dessus, et on ajoute du monde pour les urgences.`}; }}
);

window.CAS.push({id:'secteur', b:BL, t:'Trois entreprises, un seul choix', x:`Tu n'es pas du métier. Tu as 60 000 € d'apport. Trois dossiers sur la table :
- **Métallerie**, 5 salariés, EBE retraité 75 000 €, prix 240 000 €. Le patron fait tous les devis et part dans 2 mois.
- **Menuiserie**, 12 salariés, EBE retraité 90 000 €, prix 300 000 €. Un chargé d'affaires solide, mais 70 % de fenêtres chez des particuliers.
- **Fermetures**, 14 salariés, EBE retraité 130 000 €, prix 560 000 €. 800 contrats d'entretien, un chef d'équipe de 59 ans.
Classe-les pour toi, explique pourquoi, et dis ce que tu dois vérifier avant d'aller plus loin sur la première.`,
g:["J'écarte ou je mets en dernier la boîte où le patron fait tout","Je relie la menuiserie à sa dépendance aux fenêtres et aux particuliers","Je vois la valeur des contrats d'entretien, et je demande à les vérifier","Je repère que le chef d'équipe de 59 ans est un risque à préparer","Je compare prix, apport et capacité de remboursement : 560 000 € avec 60 000 € d'apport, c'est difficile sans crédit vendeur ni partenaire"]});
}
