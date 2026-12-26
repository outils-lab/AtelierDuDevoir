/* École du repreneur : contenu des cours (2/4) — l'argent */
COURS.push({id:'compta', bloc:"L'argent", t:'Comptabilité', d:"Tenir les comptes courants, comprendre chaque ligne, repérer une erreur.",
seule:["Lire une facture et proposer l'écriture","Classer et nommer les pièces","Rapprocher la banque et les factures","Signaler les doublons et les factures manquantes"],
prep:["Expliquer un bilan ligne par ligne","Comparer trois années et sortir les anomalies","Préparer les questions pour l'expert-comptable"],
toi:["Valider les cas douteux","Signer les comptes : tu en es responsable","Faire valider le bilan et les déclarations par l'expert-comptable"],
ask:["Voici mon compte de résultat sur 3 ans. Quelles sont les 5 évolutions qui doivent m'inquiéter ?","Quelle écriture pour cette facture ? Explique le débit et le crédit.","Liste les paiements bancaires qui n'ont pas de facture."],
l:[
{id:'c1', t:"Les pièces et le classement", o:"Mettre en place l'organisation qui rend tout le reste possible.",
x:`La règle de base : **pas d'écriture sans pièce**. Chaque euro qui bouge doit avoir un papier, ou un fichier.
# Les pièces
- **Factures d'achat** : acier, gaz, location, téléphone.
- **Factures de vente** : numérotées dans l'ordre, sans trou.
- **Relevés de banque**.
- **Bulletins de paie** et déclarations sociales.
- **Notes de frais** avec justificatif.
- **Contrats** : bail, emprunt, crédit-bail, assurance.
# Le rythme du professionnel
- **Chaque jour** : on scanne et on classe.
- **Chaque semaine** : on enregistre et on relance.
- **Chaque mois** : on rapproche la banque, on déclare la TVA, on regarde la marge.
- **Chaque année** : on fait l'inventaire et le bilan.
# Durée de conservation
Les livres et pièces comptables se gardent **10 ans**.
# Facture électronique
Toutes les entreprises doivent déjà pouvoir **recevoir** des factures électroniques depuis le 1er septembre 2026. Une petite entreprise devra aussi les **émettre à partir du 1er septembre 2027**, via une plateforme agréée. Un PDF envoyé par mail ne suffira plus entre entreprises.`,
cas:"Chez Bertin, les bons de livraison restent dans les camionnettes. Résultat : en mars, personne ne sait si 3 400 € d'acier ont été livrés deux fois ou facturés deux fois.",
ex:["Une facture fournisseur de 2 400 € arrive. Quels trois documents compares-tu avant de payer ?","Le **bon de commande** (ce que tu as demandé, à quel prix), le **bon de livraison** (ce que tu as reçu) et la **facture**. Les trois doivent coller. Ça s'appelle le contrôle à trois."],
ia:"C'est le terrain idéal : lecture des factures, classement, contrôle à trois. Elle ne te montre que les écarts.",
q:[["Combien de temps garder les pièces comptables ?",["3 ans","5 ans","10 ans"],2,"10 ans pour les livres et pièces comptables."],
["À partir de quand une petite entreprise doit-elle émettre ses factures en électronique ?",["1er septembre 2027","1er janvier 2030","C'est facultatif"],0,"La réception est obligatoire depuis septembre 2026, l'émission le devient en septembre 2027."],
["Le contrôle à trois compare :",["Devis, plan, photo","Commande, livraison, facture","Banque, caisse, chéquier"],1,"C'est ce qui évite de payer ce qu'on n'a pas reçu."]]},
{id:'c2', t:"Débit, crédit et plan comptable", o:"Comprendre la logique de toute la comptabilité.",
x:`Chaque opération s'écrit **deux fois** : d'où vient l'argent, où il va. C'est la **partie double**.
- **Crédit** = d'où ça vient (la ressource).
- **Débit** = où ça va (l'emploi).
Oublie le sens du mot « crédit » à la banque : le relevé est écrit du point de vue de la banque, donc à l'envers du tien.
Le total des débits est **toujours égal** au total des crédits. Sinon, il y a une erreur.
# Les classes de comptes
| Classe | Contenu | Exemples |
| 1 | Capitaux et emprunts | 101 capital, 164 emprunt |
| 2 | Ce qui dure | 215 machines, 218 véhicules |
| 3 | Stocks | 31 acier |
| 4 | Les tiers | 401 fournisseurs, 411 clients, 445 TVA |
| 5 | L'argent | 512 banque |
| 6 | Les charges | 601 matières, 641 salaires |
| 7 | Les produits | 701 ventes, 704 travaux |
Les classes 1 à 5 forment le **bilan** : ce que la boîte possède et doit. Les classes 6 et 7 forment le **compte de résultat** : ce qu'elle a consommé et vendu.
# L'astuce
Une **charge** augmente au débit. Un **produit** augmente au crédit. L'argent qui **entre** en banque : débit du 512. L'argent qui **sort** : crédit du 512.`,
cas:"Bertin paie 500 € de loyer d'une nacelle par virement (hors TVA pour simplifier) : débit 613 Locations 500, crédit 512 Banque 500.",
ex:["Un client te verse 3 000 € pour une facture déjà enregistrée. Quelle écriture ?","**Débit 512 Banque 3 000** (l'argent entre), **crédit 411 Clients 3 000** (il ne te doit plus rien). Attention : ce n'est pas une vente. La vente a déjà été enregistrée à la facture."],
ia:"Elle propose l'écriture et explique pourquoi. À toi de reconnaître quand le sens est inversé.",
q:[["Un achat d'acier s'enregistre dans la classe :",["4","6","7"],1,"C'est une charge : compte 601."],
["Ton compte en banque augmente. Dans TA comptabilité, le 512 est :",["Débité","Crédité","Soldé"],0,"L'argent entre : il va dans la banque, donc débit."],
["Une écriture avec 1 200 au débit et 1 000 au crédit est :",["Normale","Forcément fausse","Possible pour la TVA"],1,"Débits et crédits doivent toujours être égaux."]]},
{id:'c3', t:"Enregistrer un achat, une vente, un salaire", o:"Passer les écritures de tous les jours.",
x:`On range les écritures dans des **journaux** : achats, ventes, banque, opérations diverses (dont la paie).
# Facture d'achat : 1 000 € HT d'acier
| Compte | Débit | Crédit |
| 601 Achats matières | 1 000 | |
| 44566 TVA déductible | 200 | |
| 401 Fournisseur | | 1 200 |
Au paiement : débit 401 pour 1 200, crédit 512 pour 1 200.
# Facture de vente : portail à 5 000 € HT
| Compte | Débit | Crédit |
| 411 Client | 6 000 | |
| 704 Travaux | | 5 000 |
| 44571 TVA collectée | | 1 000 |
# Un salaire, version simple
Le **brut** est une charge (641). Les **cotisations patronales** aussi (645). Le salarié reçoit le **net** (421). L'État et les caisses reçoivent le reste (431, 437, 442).
Repère : un salarié à 2 300 € brut coûte en général entre **2 900 et 3 300 €** par mois à l'entreprise, selon les allègements.
# Ce qu'il faut retenir
La charge se compte **à la facture**, pas au paiement. C'est pour ça que le résultat et la banque ne disent jamais la même chose.`,
cas:"Le 28 décembre, Bertin reçoit 12 000 € HT d'acier facturés, payables fin février. La charge compte dans l'année qui finit, même si l'argent sort l'année suivante.",
ex:["Enregistre une facture de gaz de soudage : 300 € HT, TVA 20 %.","**Débit** 602 ou 601 Achats : 300. **Débit** 44566 TVA déductible : 60. **Crédit** 401 Fournisseur : 360. Total débit 360 = total crédit 360."],
ia:"Sur ces écritures répétitives, elle fait presque tout. Contrôle par sondage : 10 factures au hasard chaque mois.",
q:[["Un portail vendu 5 000 € HT avec TVA à 20 %. Le client te doit :",["5 000 €","6 000 €","4 000 €"],1,"5 000 + 1 000 de TVA. Mais la TVA n'est pas à toi."],
["Quand une charge est-elle comptée en comptabilité ?",["Au paiement","À la facture ou à la livraison","À la fin de l'année"],1,"C'est la comptabilité d'engagement."],
["Dans la facture de vente, le compte 44571 est :",["De la TVA collectée que tu dois à l'État","Un bénéfice","Une remise client"],0,"Tu l'encaisses pour le compte de l'État."]]},
{id:'c4', t:"La TVA", o:"Ne plus jamais confondre ton argent et celui de l'État.",
x:`Tu **collectes** la TVA auprès de tes clients, tu **déduis** celle payée à tes fournisseurs, tu **reverses** la différence.
**TVA à payer = TVA collectée − TVA déductible**
# Les taux
- **20 %** : le cas général.
- **10 %** : travaux d'amélioration dans un logement de plus de 2 ans.
- **5,5 %** : certains travaux de rénovation énergétique du logement.
Un taux réduit appliqué à tort, c'est **toi** qui paies la différence. Fais confirmer les cas douteux.
# Le piège du bâtiment : l'autoliquidation
Quand tu es **sous-traitant** d'une autre entreprise pour des travaux de bâtiment, tu factures **sans TVA**, avec la mention « autoliquidation ». C'est ton donneur d'ordre qui la déclare. Et si c'est toi qui sous-traites une pose, tu la déclares à la place du poseur.
# Quand est-elle due ?
Sur un **acompte**, dès l'encaissement. Ne dépense pas tout l'acompte.
# Le réflexe
Vire chaque semaine la TVA collectée sur un **compte à part**. Beaucoup de boîtes tombent parce qu'elles ont dépensé la TVA.`,
cas:"En mai, Bertin facture 80 000 € HT (16 000 € de TVA) et achète pour 35 000 € HT (7 000 € de TVA). Il doit 9 000 € à l'État.",
ex:["Une entreprise générale te sous-traite la pose de garde-corps pour 20 000 € HT. Quel montant sur ta facture ?","**20 000 €**, sans TVA, avec la mention « Autoliquidation ». Tu gardes le droit de déduire la TVA sur tes achats, donc l'État peut même te devoir de l'argent."],
ia:"Elle prépare la déclaration, vérifie les taux ligne par ligne et t'alerte sur la somme à mettre de côté. Tu valides avant l'envoi.",
q:[["Tu collectes 16 000 € et tu déduis 7 000 €. Tu reverses :",["23 000 €","9 000 €","16 000 €"],1,"16 000 − 7 000."],
["Tu es sous-traitant d'un maçon sur un chantier. Ta facture est :",["Avec 20 % de TVA","Avec 10 % de TVA","Sans TVA, avec la mention autoliquidation"],2,"Le donneur d'ordre déclare la TVA."],
["L'argent de la TVA encaissée est :",["Du bénéfice","Une dette envers l'État","Une réserve de sécurité"],1,"Elle passe par ta banque, elle n'est pas à toi."]]},
{id:'c5', t:"Rapprocher et lettrer", o:"Vérifier que la comptabilité dit la vérité.",
x:`# Le rapprochement bancaire
Chaque mois, tu compares le **solde du compte 512** dans ta comptabilité avec le **solde du relevé**. Les écarts normaux : un chèque pas encore encaissé, un virement du 31 arrivé le 1er. Tous les autres écarts sont des erreurs, des oublis, ou une fraude.
# Le lettrage
Dans chaque compte client et fournisseur, tu associes le paiement à sa facture. Ce qui reste non lettré, c'est :
- côté **clients** : ce qu'on te doit ;
- côté **fournisseurs** : ce que tu dois.
# La balance âgée
C'est la liste des impayés rangés par retard : moins de 30 jours, 30 à 60, plus de 60. **Le document que tu regardes chaque lundi.** Plus une facture vieillit, moins elle a de chances d'être payée.
# Repérer une fraude
- Un fournisseur qui « change de RIB » par mail : **tu rappelles** au numéro que tu avais déjà.
- Deux paiements identiques à quelques jours d'écart.
- Une même personne qui commande, valide et paie.`,
cas:"En rapprochant avril, l'assistante trouve un prélèvement de 89 € par mois pour un logiciel que plus personne n'utilise depuis deux ans : 2 136 € perdus.",
ex:["Ta comptabilité affiche 42 300 € en banque, le relevé 45 100 €. Un chèque fournisseur de 2 800 € n'est pas encore encaissé. Y a-t-il un problème ?","45 100 − 2 800 = **42 300**. Tout est expliqué, aucun problème. Note l'écart, et vérifie que le chèque passe le mois suivant."],
ia:"Automatisable presque entièrement : elle rapproche, lettre, et ne te montre que ce qu'elle n'arrive pas à expliquer.",
q:[["Le rapprochement bancaire se fait :",["Chaque mois au minimum","Une fois par an","En cas de doute"],0,"Plus tu attends, plus l'erreur est dure à retrouver."],
["Un fournisseur t'envoie un nouveau RIB par mail. Tu fais quoi ?",["Tu changes le RIB","Tu réponds au mail pour confirmer","Tu l'appelles au numéro déjà connu"],2,"Répondre au mail, c'est peut-être répondre au voleur."],
["La balance âgée sert à :",["Voir l'ancienneté des salariés","Voir les impayés par retard","Peser l'acier"],1,"C'est ta liste de relances de la semaine."]]},
{id:'c6', t:"Les écritures de fin d'année", o:"Comprendre ce que l'expert-comptable ajoute avant de sortir le bilan.",
x:`En fin d'année, on remet chaque charge et chaque produit **dans la bonne année**.
# Amortissement
Une plieuse à 50 000 € sert 10 ans. On ne compte pas 50 000 € la première année, mais **5 000 € par an**. L'argent est sorti d'un coup, la charge s'étale.
# Inventaire du stock
On compte physiquement l'acier. Le stock n'est pas une charge : c'est de la valeur encore là.
# Travaux en cours
Au 31 décembre, un escalier est à moitié fabriqué. Ces heures et cette matière doivent être comptées dans les **en-cours**, sinon le résultat est faux. **En métallerie, c'est l'erreur la plus fréquente, et l'endroit le plus facile pour embellir un bilan.**
# Provisions
Un client de 15 000 € est en faillite ? On constate la perte probable tout de suite.
# Charges à payer et charges d'avance
L'électricité de décembre facturée en janvier : on l'ajoute. L'assurance payée pour toute l'année suivante : on la retire.`,
cas:"Un cédant présente 60 000 € de bénéfice. Mais ses en-cours sont passés de 25 000 à 70 000 € sans explication. Le vrai bénéfice est peut-être de 15 000 €.",
ex:["Un fourgon à 36 000 € est amorti sur 5 ans, acheté le 1er juillet. Quelle charge la première année (exercice au 31 décembre) ?","36 000 ÷ 5 = 7 200 € par an. Pour 6 mois : **3 600 €**."],
ia:"Elle contrôle la cohérence des en-cours avec les heures pointées et liste les factures à cheval sur deux années.",
q:[["Une machine à 50 000 € amortie sur 10 ans crée une charge annuelle de :",["50 000 €","5 000 €","500 €"],1,"On étale le coût sur la durée d'usage."],
["Gonfler les travaux en cours au bilan a pour effet de :",["Augmenter le bénéfice affiché","Diminuer le chiffre d'affaires","Ne rien changer"],0,"C'est un classique à vérifier avant un rachat."],
["L'amortissement fait-il sortir de l'argent de la banque chaque année ?",["Oui","Non"],1,"L'argent est sorti à l'achat. C'est une charge calculée."]]},
{id:'c7', t:"Lire le compte de résultat", o:"Descendre du chiffre d'affaires au bénéfice, étage par étage.",
x:`Voici l'année de l'Atelier Bertin.
| Ligne | Montant |
| Chiffre d'affaires | 900 000 |
| − Matière | 270 000 |
| − Sous-traitance (finitions) | 60 000 |
| − Autres charges externes | 130 000 |
| − Salaires et cotisations | 340 000 |
| − Impôts et taxes | 10 000 |
| **= EBE** | **90 000** |
| − Amortissements | 25 000 |
| = Résultat d'exploitation | 65 000 |
| − Intérêts d'emprunt | 5 000 |
| = Résultat avant impôt | 60 000 |
| − Impôt sur les sociétés | 10 750 |
| **= Résultat net** | **49 250** |
# L'EBE, la ligne la plus importante
L'**excédent brut d'exploitation**, c'est ce que le métier dégage, avant les machines, la banque et l'impôt. C'est lui qui remboursera ton emprunt de rachat. Ici **10 %** du chiffre d'affaires.
# Les trois questions à se poser
- La **matière** pèse combien ? 30 % ici. Si ça passe à 35 %, on chiffre mal ou on gaspille.
- Les **salaires** pèsent combien ? 38 % ici.
- L'EBE **monte ou descend** sur 3 ans ? La tendance compte plus que le chiffre.`,
cas:"Le chiffre d'affaires de Bertin a monté de 12 % en deux ans, mais l'EBE est passé de 13 % à 10 %. Il travaille plus pour gagner moins.",
ex:["La matière monte à 300 000 € et tout le reste est identique. Que devient l'EBE ? Et en pourcentage ?","EBE = 90 000 − 30 000 = **60 000 €**, soit **6,7 %** au lieu de 10 %. 11 % de hausse sur la matière a mangé un tiers de l'EBE."],
ia:"Donne-lui trois comptes de résultat : elle calcule tous les ratios et t'explique les variations en deux minutes.",
q:[["Quelle ligne rembourse l'emprunt de rachat ?",["Le chiffre d'affaires","L'EBE","L'amortissement"],1,"L'EBE est ce que l'activité produit réellement, avant banque et impôt."],
["Le chiffre d'affaires monte et l'EBE baisse. Le plus probable :",["On vend trop bas ou on dérape en heures","Tout va bien","C'est la faute de l'amortissement"],0,"L'amortissement est en dessous de l'EBE, il n'y joue pas."],
["Chez Bertin, l'EBE représente quelle part du chiffre d'affaires ?",["5 %","10 %","30 %"],1,"90 000 ÷ 900 000."]]},
{id:'c8', t:"Lire le bilan", o:"Voir si la boîte est solide ou fragile.",
x:`Le bilan est une **photo** au dernier jour de l'année. À gauche ce que la boîte **possède**, à droite **avec quel argent**.
| Actif (possède) | | Passif (financé par) | |
| Machines, véhicules | 110 000 | Capital et réserves | 100 750 |
| Stock d'acier | 35 000 | Résultat de l'année | 49 250 |
| Travaux en cours | 25 000 | Emprunts | 70 000 |
| Clients | 150 000 | Fournisseurs | 75 000 |
| Autres créances | 10 000 | Impôts, cotisations | 55 000 |
| Banque | 40 000 | Acomptes clients | 20 000 |
| **Total** | **370 000** | **Total** | **370 000** |
# Les trois calculs à faire
- **Capitaux propres** : 100 750 + 49 250 = **150 000 €**, soit 40 % du total. C'est solide. Sous 20 %, méfiance.
- **Dettes bancaires** : 70 000 €, moins que les capitaux propres. Bien.
- **Besoin en fonds de roulement** : (35 000 + 25 000 + 150 000 + 10 000) − (75 000 + 55 000 + 20 000) = **70 000 €**. C'est l'argent bloqué en permanence dans le fonctionnement.
# Les signaux d'alerte
Capitaux propres négatifs, stock qui gonfle, clients qui traînent, dettes envers l'Urssaf ou les impôts, compte courant d'associé très élevé.`,
cas:"Bertin a 150 000 € de factures clients dehors. Rapporté à ses ventes TTC, c'est environ 50 jours. Gagner 10 jours mettrait près de 30 000 € en banque.",
ex:["Une société affiche 20 000 € de capitaux propres, 160 000 € d'emprunts et 95 000 € dus à l'Urssaf. Ton avis avant de la racheter ?","**Alerte rouge.** Presque rien en propre, beaucoup de banque, et une dette sociale énorme : elle se finance en ne payant pas ses cotisations. Il faut comprendre pourquoi, et le prix doit en tenir compte. Souvent, on passe son chemin."],
ia:"Elle calcule les ratios et compare avec les années précédentes. Demande-lui toujours de montrer le détail du calcul.",
q:[["Le bilan est :",["Une photo à une date","Le film de l'année","La liste des ventes"],0,"Le film de l'année, c'est le compte de résultat."],
["Des capitaux propres négatifs signifient que :",["La boîte a trop de trésorerie","Les pertes ont mangé le capital","La boîte n'a pas de dette"],1,"C'est un signal d'alerte sérieux."],
["Le besoin en fonds de roulement, c'est :",["L'argent bloqué dans le fonctionnement quotidien","Le salaire du patron","Le prix des machines"],0,"Stocks et clients, moins ce que tu dois aux fournisseurs et à l'État."]]},
{id:'c9', t:"Cas complet : un mois de comptes", o:"Tout enchaîner comme un professionnel.",
x:`Voici le mois de mars d'une petite métallerie. Prends une feuille et fais-le **à la main** avant de regarder le corrigé.
# Les opérations
- 2 mars : achat d'acier 4 000 € HT, TVA 20 %, payable à 30 jours.
- 5 mars : acompte client de 3 600 € TTC reçu (dont 600 € de TVA).
- 12 mars : facture de vente à une entreprise, 15 000 € HT, TVA 20 %.
- 15 mars : facture en sous-traitance de bâtiment, 8 000 € HT, autoliquidation.
- 20 mars : loyer 1 500 € HT, TVA 20 %, payé par virement.
- 31 mars : salaires et cotisations, coût total 13 000 €, dont 9 000 € payés dans le mois.
# Ce que tu dois trouver
- le résultat du mois, sans amortissement ;
- la TVA à payer ;
- la variation de la banque.
Compte de tête d'abord, puis pose les calculs. Si tu trouves les trois, tu as compris l'essentiel de la matière.`,
cas:"L'acompte n'est pas une vente : le travail n'est pas fait. C'est une dette envers le client, au passif.",
ex:["Résultat, TVA à payer, variation de la banque : tes réponses ?",`**Résultat** : ventes 15 000 + 8 000 = 23 000. Charges 4 000 + 1 500 + 13 000 = 18 500. Résultat = **+4 500 €**.
**TVA** : collectée 600 (acompte) + 3 000 (vente) + 0 (autoliquidation) = 3 600. Déductible 800 + 300 = 1 100. À payer : **2 500 €**.
**Banque** : +3 600 (acompte) − 1 800 (loyer TTC) − 9 000 (salaires) = **−7 200 €**.
Le mois est bénéficiaire et la banque a perdu 7 200 €. **C'est toute la gestion d'une métallerie en une ligne.**`],
ia:"Donne-lui les mêmes opérations et compare avec ton calcul. Vérifie surtout l'acompte et l'autoliquidation : ce sont ses erreurs classiques.",
q:[["Dans ce cas, l'acompte de 3 600 € augmente :",["Le résultat","La banque et la dette envers le client","Rien du tout"],1,"Ce ne sera une vente qu'une fois le travail réalisé."],
["Un mois bénéficiaire avec une banque qui baisse, c'est :",["Impossible","Une fraude","Courant"],2,"Le résultat compte les factures, la banque compte les paiements."],
["La facture de sous-traitance ajoute combien de TVA collectée ?",["0 €","1 600 €","800 €"],0,"Autoliquidation : c'est le donneur d'ordre qui la déclare."]]}
]});

COURS.push({id:'devis', bloc:"L'argent", t:'Prix et devis', d:"Le cœur du métier de patron : vendre au bon prix.",
seule:["Chiffrer un ouvrage standard avec ta grille, dans un tableur","Mettre en page et envoyer le devis après ton accord","Relancer à 7 et 15 jours","Créer acompte, liste d'achat et créneau à la signature"],
prep:["Estimer les heures à partir d'anciens chantiers proches","Repérer les oublis d'un devis","Comparer prévu et réel par chantier"],
toi:["Fixer le taux horaire et la marge minimale","Valider tout sur-mesure et toute structure","Négocier"],
ask:["À partir de cette grille et de ces cotes, prépare le devis et liste ce qu'il te manque.","Voici mon devis. Quels postes ai-je pu oublier ?","Quels types d'ouvrages m'ont fait gagner le plus par heure l'an dernier ?"],
l:[
{id:'d1', t:"Ton vrai coût horaire", o:"Savoir combien coûte une heure vendue, tout compris.",
x:`Le client ne paie que les heures passées sur son ouvrage. Ces heures doivent payer **tout le reste** : ton salaire, l'assistante, le loyer, les camions, l'assurance.
# Étape 1 : compter les heures vendables
Un salarié à temps plein travaille environ 1 600 heures par an. Mais il range, entretient, se forme, est parfois malade. Compte plutôt **1 350 heures vendables**.
Chez Bertin, 5 personnes produisent : 5 × 1 350 = **6 750 heures**.
# Étape 2 : additionner tout ce qui n'est pas matière ni sous-traitance
| Poste | Montant |
| Charges externes | 130 000 |
| Salaires (tous, bureau et patron compris) | 340 000 |
| Impôts et taxes | 10 000 |
| Amortissements | 25 000 |
| Intérêts | 5 000 |
| **Total** | **510 000** |
# Étape 3 : diviser
510 000 ÷ 6 750 = **75,60 € de l'heure**. C'est le coût de revient d'une heure. **En dessous, tu paies pour travailler.**
Pour gagner de l'argent, tu vends l'heure plus cher : 85 € par exemple.`,
cas:"L'ancien patron vendait l'heure 62 € « parce que le voisin fait pareil ». Il perdait 13 € par heure sans le savoir, et se rattrapait sur la matière.",
ex:["Un poseur part en arrêt long : il ne reste que 4 personnes qui produisent, et les coûts ne baissent que de 25 000 €. Que devient le coût horaire ?","485 000 ÷ (4 × 1 350 = 5 400) = **89,80 €**. Le coût de l'heure dépend surtout du **nombre d'heures vendues**. Une équipe mal occupée coûte plus cher qu'une équipe bien payée."],
ia:"Elle recalcule ton taux chaque mois à partir de la comptabilité et des heures pointées, et te prévient s'il dérive.",
q:[["Pourquoi ne pas compter 1 600 heures vendables par personne ?",["Parce qu'une partie du temps n'est pas facturable","Parce que la loi l'interdit","Pour payer moins d'impôt"],0,"Rangement, entretien, absences, formation : personne ne les paie directement."],
["Le salaire de l'assistante est couvert par :",["Une ligne à part sur le devis","Le taux horaire de production","L'État"],1,"Les frais généraux sont répartis sur les heures vendues."],
["Moins d'heures vendues avec les mêmes frais, le coût horaire :",["Baisse","Monte","Ne change pas"],1,"Les mêmes frais se partagent sur moins d'heures."]]},
{id:'d2', t:"Construire un prix", o:"Chiffrer un ouvrage sans rien oublier.",
x:`# La méthode
**Prix = matière + sous-traitance + heures × taux de vente + frais du chantier + marge pour risque**
# Exemple : garde-corps de 10 m
| Poste | Calcul | Montant |
| Acier et quincaillerie | avec 10 % de chutes | 650 |
| Thermolaquage | sous-traité | 380 |
| Étude et relevé | 3 h × 85 € | 255 |
| Atelier | 16 h × 85 € | 1 360 |
| Pose | 2 pers. × 5 h × 85 € | 850 |
| Déplacement, fixations | | 90 |
| Marge sur matière et sous-traitance | 15 % de 1 030 | 155 |
| Aléas | 3 % | 112 |
| **Prix HT** | | **3 852** |
# Les oublis qui coûtent cher
Le relevé de cotes, le temps de chargement, le trajet, la deuxième personne à la pose, la nacelle, l'évacuation de l'ancien ouvrage, les retouches de peinture, le stationnement, le transport chez le galvaniseur.
# Marge ou coefficient ?
Un produit qui coûte 100 et se vend 125 a un **coefficient** de 1,25, mais un **taux de marge sur le prix** de 20 %, pas de 25 %. Beaucoup de patrons se trompent là-dessus.`,
cas:"Le même garde-corps au 3e étage sans ascenseur : la pose passe de 10 à 16 heures. Le prix doit monter de 510 €. D'où l'intérêt de visiter.",
ex:["Un ouvrage te coûte 2 000 €. Tu veux garder 20 % du prix de vente. À combien le vends-tu ?","Prix = 2 000 ÷ (1 − 0,20) = **2 500 €**. Si tu fais 2 000 × 1,20 = 2 400 €, il ne te reste que 16,7 %."],
ia:"Elle chiffre les ouvrages standards à 100 % avec ta grille. Utilise des formules de tableur pour les calculs : l'IA remplit, le tableur calcule.",
q:[["Coût 800 €, prix de vente 1 000 €. La marge sur le prix est de :",["25 %","20 %","80 %"],1,"200 ÷ 1 000."],
["Quel poste est le plus souvent oublié ?",["L'acier","La deuxième personne à la pose","La TVA"],1,"La pose à deux double les heures."],
["Pour garder 30 % du prix avec un coût de 700 €, tu vends à :",["910 €","1 000 €","1 030 €"],1,"700 ÷ 0,70 = 1 000."]]},
{id:'d3', t:"Écrire un devis qui protège", o:"Un devis clair, signé, qui évite les disputes.",
x:`Un devis signé est un **contrat**. Ce qui n'est pas écrit se discutera à tes frais.
# Ce qu'il doit contenir
- Identité, adresse, SIRET, et pour une société le capital et le RCS.
- **Assurance décennale** : assureur et zone couverte.
- Date, durée de validité (30 jours, car l'acier bouge).
- Description précise : dimensions, nuance, finition, couleur RAL, quincaillerie.
- Prix HT, taux de TVA, TTC.
- Délai, conditions de paiement, acompte.
# Les phrases qui sauvent
- **« Non compris »** : électricité, maçonnerie, reprise d'enduit, évacuation.
- « Accès dégagé et stationnement à la charge du client. »
- « Prix révisable si la commande est signée après le… »
- « Toute modification fera l'objet d'un devis complémentaire signé. »
# Avec un particulier
Si le devis est signé chez lui, il a en général **14 jours pour se rétracter**, et tu ne peux pas encaisser d'argent pendant les 7 premiers jours. Tu dois aussi indiquer un médiateur de la consommation. Le sur-mesure a des règles particulières : fais valider ton modèle une fois par un avocat.
# L'acompte
30 % à la commande, 40 % au départ atelier, 30 % à la réception : c'est un bon équilibre. L'acompte paie la matière.`,
cas:"Un client de Bertin refuse 1 100 € de maçonnerie en disant « je pensais que c'était compris ». Une ligne « non compris » aurait évité trois semaines de dispute.",
ex:["Pendant la pose, le client demande « tant que vous y êtes » un portillon en plus. Que fais-tu ?","Tu dis oui, **avec un devis complémentaire signé avant** de commencer. Même par mail, même pour 200 €. Sinon tu travailles gratuitement ou tu te fâches."],
ia:"Elle rédige la description et les « non compris » à partir de tes notes dictées en sortant de la visite.",
q:[["Pourquoi limiter la validité d'un devis à 30 jours ?",["Le prix de la matière peut bouger","C'est interdit au-delà","Pour stresser le client"],0,"Une hausse d'acier peut avaler toute ta marge."],
["Le client demande une modification en cours de chantier :",["Tu la fais, tu verras après","Tu fais signer un devis complémentaire","Tu refuses toujours"],1,"Écrit et signé avant de commencer."],
["À quoi sert d'abord l'acompte ?",["À payer la matière","À payer tes vacances","À remplacer l'assurance"],0,"Il évite que tu avances l'argent du client."]]},
{id:'d4', t:"Prévu contre réel", o:"Savoir chantier par chantier où tu gagnes de l'argent.",
x:`Le devis est une **hypothèse**. Le chantier donne la **réponse**. Si tu ne compares pas, tu refais la même erreur toute l'année.
# Ce qu'il faut mesurer
- Heures d'atelier et de pose **par chantier**. Une feuille simple ou une application au téléphone.
- Matière réellement consommée.
- Reprises et retouches, avec la cause.
# Le tableau du mois
| Chantier | Heures prévues | Heures réelles | Marge prévue | Marge réelle |
| Portail Martin | 32 | 30 | 620 | 790 |
| Escalier école | 85 | 118 | 1 900 | −905 |
| Garde-corps résidence | 140 | 137 | 3 100 | 3 355 |
L'escalier de l'école a perdu 2 805 € de marge : presque tout ce que le garde-corps de la résidence a rapporté.
# Faire noter les heures sans braquer l'équipe
Explique le but : **« je veux savoir si mes devis sont bons, pas si vous êtes lents »**. Puis montre les résultats, les bons comme les mauvais. Et ne t'en sers jamais pour piéger quelqu'un.
# La boucle
Chaque écart de plus de 10 % corrige ta **grille de temps**. Au bout de 30 chantiers, tes devis deviennent très justes.`,
cas:"Bertin découvre que tous ses escaliers dérapent de 25 %. Il augmente ses temps d'escalier, en vend un peu moins, et gagne plus.",
ex:["33 heures de dépassement sur l'escalier de l'école, à 85 € de l'heure : combien de marge perdue ?","33 × 85 = **2 805 €**. La marge passe de 1 900 € à −905 €. Tu as payé pour travailler."],
ia:"Elle met à jour ta grille de temps toute seule à partir des chantiers terminés. Mais si les heures ne sont pas notées, elle ne peut rien faire.",
q:[["À quoi sert de comparer prévu et réel ?",["À sanctionner","À corriger les prochains devis","À calculer la TVA"],1,"C'est ce qui rend ta grille de temps fiable."],
["Un type d'ouvrage dérape à chaque fois de 25 %. La bonne réaction :",["Augmenter le temps prévu au devis et chercher la cause","Demander à l'équipe d'aller plus vite","Ne plus noter les heures"],0,"Si ça dérape toujours, c'est le devis qui est faux."],
["Sans heures notées par chantier :",["L'IA les devine","Tu ne sais pas où tu gagnes","Le comptable s'en charge"],1,"Aucun outil ne remplace la donnée de départ."]]}
]});

COURS.push({id:'tresorerie', bloc:"L'argent", t:'Trésorerie', d:"Ne jamais manquer d'argent, même quand la boîte gagne sa vie.",
seule:["Mettre à jour la prévision à 3 mois chaque nuit","Envoyer les relances selon ton barème","T'alerter 6 semaines avant un trou"],
prep:["Préparer un dossier de découvert ou de prêt","Simuler une embauche ou un achat"],
toi:["Appeler le client qui ne paie pas","Valider chaque virement","Négocier avec la banque"],
ask:["Est-ce que je peux payer les salaires, la TVA et l'acier d'ici fin avril ?","Si le client X paie avec 45 jours de retard, à quelle date je passe dans le rouge ?","Combien me coûterait un soudeur de plus sur 12 mois, trésorerie comprise ?"],
l:[
{id:'t1', t:"Pourquoi une boîte rentable coule", o:"Comprendre le besoin en fonds de roulement.",
x:`Une entreprise ne meurt pas parce qu'elle perd de l'argent. Elle meurt le jour où elle **ne peut plus payer**.
# Le décalage
Tu paies l'acier à 30 jours, les salaires à la fin du mois, et le client te paie à 60 jours. Entre les deux, c'est ton argent. Ce montant bloqué s'appelle le **besoin en fonds de roulement**, ou BFR.
Chez Bertin, il vaut 70 000 €. La boîte dispose de 110 000 € de ressources longues disponibles. Il lui reste donc 110 000 − 70 000 = **40 000 €** en banque.
# Le piège de la croissance
Tu décroches un gros marché et tu doubles l'activité ? Ton BFR double aussi. Il te faut **70 000 € de plus, tout de suite**, avant d'avoir touché un euro. Beaucoup de boîtes coulent sur leur plus belle année.
# Les 5 leviers
- Demander des **acomptes**.
- Facturer **à l'avancement**.
- Facturer **le jour même**.
- **Relancer** avant l'échéance.
- Réduire le **stock** qui dort.`,
cas:"Un repreneur gagne un marché de 200 000 € trois mois après le rachat. Sans acompte négocié, il doit avancer 90 000 €. Il a failli déposer le bilan avec un carnet plein.",
ex:["Un chantier de 60 000 € HT dure 2 mois, payé 60 jours après la fin. Tu dépenses 48 000 €. Combien dois-tu avancer sans acompte ? Et avec 30 % d'acompte ?","Sans acompte : **48 000 €**, pendant presque 4 mois. Avec 30 % (18 000 €) : **30 000 €**. L'acompte réduit ton besoin de plus d'un tiers."],
ia:"Elle simule l'effet d'un nouveau marché sur ta trésorerie avant que tu signes.",
q:[["Une boîte rentable peut-elle déposer le bilan ?",["Non, jamais","Oui, si elle manque de trésorerie","Seulement si elle fraude"],1,"C'est même fréquent en pleine croissance."],
["Quand l'activité double, le BFR :",["Baisse","Reste stable","Augmente fortement"],2,"Plus de stock et plus de clients qui te doivent de l'argent."],
["Quel levier agit le plus vite ?",["Facturer le jour de la fin du chantier","Changer de logiciel","Acheter une machine"],0,"Gratuit, immédiat, et souvent négligé."]]},
{id:'t2', t:"Le plan de trésorerie", o:"Construire ta prévision sur 3 mois.",
x:`C'est un tableau tout simple : semaine par semaine, ce qui **entre**, ce qui **sort**, ce qui **reste**. En **TTC**, à la date où l'argent bouge vraiment.
| | Janvier | Février | Mars |
| Solde de départ | 40 000 | 21 000 | −3 000 |
| + Clients | 70 000 | 62 000 | 105 000 |
| + Acomptes | 10 000 | 8 000 | 15 000 |
| − Fournisseurs | 38 000 | 35 000 | 40 000 |
| − Salaires, cotisations | 29 000 | 29 000 | 29 000 |
| − TVA, impôts | 14 000 | 12 000 | 9 000 |
| − Loyer, divers, emprunt | 18 000 | 18 000 | 18 000 |
| **Solde de fin** | **21 000** | **−3 000** | **21 000** |
Le trou de février se voit **dès janvier**. Tu as le temps d'agir : décaler un achat, demander un acompte, prévenir la banque.
# Les règles
- **Prudent** : un client qui paie toujours en retard, tu le notes en retard.
- **Mis à jour chaque semaine**, le même jour.
- **Un coussin** : vise au moins un mois de charges fixes, environ 45 000 € pour Bertin.`,
cas:"Le tableau ci-dessus est celui de Bertin. Il a appelé deux clients et décalé une livraison d'acier de 10 jours : le trou a disparu.",
ex:["Dans ce tableau, un client de 20 000 € attendu en février paie en mars. Que se passe-t-il ?","Février finit à **−23 000 €** au lieu de −3 000 €. Mars récupère les 20 000 € et finit au même solde, 21 000 €. Le problème est temporaire, mais il faut **un financement pour février**."],
ia:"À automatiser en premier. Elle reprend factures, échéances et habitudes de paiement de chaque client, et te signale les trous.",
q:[["Le plan de trésorerie se fait en :",["HT, à la date de facture","TTC, à la date réelle du paiement","HT, une fois par an"],1,"On suit l'argent qui bouge vraiment, TVA comprise."],
["Tu vois un trou dans six semaines. Le mieux :",["Attendre de voir","Agir maintenant : clients, achats, banque","Baisser les salaires"],1,"À six semaines, tu as encore toutes les solutions."],
["Un coussin raisonnable :",["Au moins un mois de charges fixes","Zéro, l'argent doit travailler","Un an de chiffre d'affaires"],0,"De quoi absorber un gros client en retard."]]},
{id:'t3', t:"Se faire payer", o:"Relancer sans se fâcher, et savoir jusqu'où aller.",
x:`# Avant : le contrat
Entre entreprises, le délai est de **30 jours** par défaut et de **60 jours** maximum à partir de la facture (ou 45 jours fin de mois). Les pénalités de retard et l'indemnité de 40 € doivent figurer sur la facture.
# La relance, étape par étape
| Quand | Quoi |
| 5 jours avant | Mail aimable : « tout est en ordre pour le règlement du… ? » |
| Échéance + 3 | Mail avec la facture jointe |
| + 10 | **Appel téléphonique**, noter la date promise |
| + 20 | Mail ferme, arrêt des nouvelles commandes |
| + 30 | Mise en demeure en recommandé |
| + 45 | Injonction de payer, avocat ou commissaire de justice |
# L'appel qui marche
« Bonjour, je vous appelle pour la facture 214 de 8 400 €, échue le 10. Est-ce qu'il y a un problème avec le chantier ? » **Puis tu te tais.** S'il y a un litige, tu le règles. Sinon : « À quelle date le virement part-il ? »
# La retenue de garantie
Dans le bâtiment, le client peut retenir jusqu'à **5 %** pendant un an. Tu peux la remplacer par une **caution bancaire** pour être payé tout de suite. Et surtout, note la date : beaucoup d'entreprises oublient de la réclamer.`,
cas:"En reprenant les dossiers, l'assistante de Bertin retrouve 11 200 € de retenues de garantie jamais réclamées.",
ex:["Un bon client, 12 % de ton chiffre d'affaires, a 40 jours de retard sur 22 000 €. Comment fais-tu ?","Tu appelles **toi-même**, pas l'assistante. Tu cherches la raison. S'il a un problème de trésorerie, tu proposes un **échéancier écrit** et tu demandes un acompte plus fort sur la suite. Tu ne lances pas de nouveau chantier sans ça."],
ia:"Les relances écrites sont automatisables à 100 %. L'appel, c'est toi : elle te prépare l'historique et la phrase d'ouverture.",
q:[["Le délai maximal habituel entre entreprises est de :",["30 jours","60 jours à partir de la facture","90 jours"],1,"30 jours par défaut, 60 au maximum en règle générale."],
["À 10 jours de retard, le plus efficace :",["Un recommandé","Un appel","Attendre"],1,"On règle vite un litige ou un oubli de vive voix."],
["La retenue de garantie de 5 % :",["Est perdue","Se réclame au bout d'un an","Est versée par l'État"],1,"À condition de noter la date et de la demander."]]},
{id:'t4', t:"Seuil de rentabilité et financement", o:"Savoir à partir de quand tu gagnes de l'argent et avec quoi financer quoi.",
x:`# Le seuil de rentabilité
C'est le chiffre d'affaires où tu ne gagnes ni ne perds rien.
- **Charges variables** (matière, sous-traitance) : 330 000 €, soit 36,7 % des ventes.
- Chaque euro vendu laisse donc **63,3 centimes** pour payer les frais fixes.
- **Frais fixes** : 510 000 €.
Seuil = 510 000 ÷ 0,633 = **805 000 €** environ. 805 ÷ 900 × 12 = 10,7 mois : Bertin l'atteint vers le **20 novembre**. Il ne gagne de l'argent que les six dernières semaines de l'année.
# Quel financement pour quoi ?
| Besoin | Financement |
| Machine, véhicule | Prêt ou crédit-bail sur sa durée de vie |
| Décalage de paiement | Découvert autorisé, affacturage |
| Gros marché public | Avance du client public |
| Rachat de l'entreprise | Prêt sur 7 ans, prêt d'honneur, crédit vendeur |
**Règle d'or : on ne paie jamais une machine avec le découvert.**
# Avant de signer un prêt
Regarde la mensualité, la garantie demandée, l'assurance, et la **marge de sécurité** : si l'activité baisse de 15 %, est-ce que ça passe encore ?`,
cas:"Un soudeur de plus coûte 42 000 € par an. À 63,3 % de marge, il faut vendre 66 000 € de plus pour qu'il se paie.",
ex:["Le loyer augmente de 12 000 € par an. De combien monte le seuil de rentabilité ?","12 000 ÷ 0,633 = environ **19 000 €** de ventes en plus, juste pour revenir au même point."],
ia:"Pose-lui la question « est-ce que je peux me le permettre ? » avec tes vrais chiffres : elle calcule le seuil et trois scénarios.",
q:[["Au seuil de rentabilité, le résultat est de :",["Zéro","10 %","Le montant des salaires"],0,"Ni perte, ni bénéfice."],
["Comment financer une machine qui dure 7 ans ?",["Avec le découvert","Avec un prêt ou un crédit-bail sur plusieurs années","En ne payant pas la TVA"],1,"La durée du financement suit la durée de vie du bien."],
["Une dépense fixe de 10 000 € en plus, avec 50 % de marge sur coûts variables, demande :",["10 000 € de ventes en plus","20 000 € de ventes en plus","5 000 € de ventes en plus"],1,"10 000 ÷ 0,50."]]}
]});
