---
title: "Human in the loop : là où une personne valide, et pourquoi"
seoTitle: "Human in the loop (IA) : où une personne valide"
description: "Human in the loop (l'humain dans la boucle) : un agent IA s'arrête et attend l'accord d'une personne avant d'agir. Où placer ces arrêts, et qui valide."
pubDate: 2026-10-10
updated: 2026-12-25
author: "Agentivity Team"
tags: ["features", "workflows"]
thumb: "/media/blog/thumbs/fr-human-in-the-loop-ai.jpg"
image: "/media/blog/hitl/fr-cover.png"
imageAlt: "Couverture avec le titre « Human in the loop : là où une personne valide » et l'illustration d'une demande avec un bouton de validation et une coche, à l'arrivée du travail de deux agents."
lang: fr
faq:
  - q: "Que veut dire HITL ?"
    a: "HITL signifie human in the loop, en français « l'humain dans la boucle ». Pour les agents IA, cela veut dire que l'agent s'arrête à des points choisis et attend qu'une personne valide, choisisse ou complète quelque chose avant d'agir. L'agent prépare le travail, et la personne garde la décision."
  - q: "Quelle est la différence entre human in the loop et human on the loop ?"
    a: "Dans la boucle (in the loop), l'agent IA ne peut pas continuer sans la réponse d'une personne. Au-dessus de la boucle (on the loop), l'agent agit seul et une personne regarde ce qu'il fait et peut intervenir. Choisissez le premier pour les actions qu'on ne peut pas annuler, et le second pour le travail qu'on peut corriger après."
  - q: "L'humain dans la boucle ralentit-il l'IA ?"
    a: "Seulement si les arrêts sont mal placés. Un arrêt a sa place là où une erreur coûterait cher ou ne peut pas être annulée. Les étapes de routine tournent seules, et le temps de la personne va aux quelques cas qui le méritent."
  - q: "Quelles actions d'une IA demandent l'accord d'une personne ?"
    a: "Celles qu'on ne peut pas annuler, celles qui touchent une personne, et celles qui engagent de l'argent ou l'organisation : envoyer un message, faire un paiement, publier, refuser un candidat, refuser un remboursement. Ajoutez les cas où l'agent n'est pas sûr et ceux où il manque quelque chose."
  - q: "Comment la question arrive-t-elle à la personne ?"
    a: "Là où la personne travaille déjà. Dans Agentivity, une demande d'accord peut arriver dans l'application que la personne utilise, par e-mail, sur Slack ou dans un formulaire, et le travail attend la réponse."
  - q: "Le contrôle humain est-il exigé par la loi ?"
    a: "Pour certains usages, oui. Dans l'Union européenne, l'article 14 du règlement sur l'IA exige que les systèmes d'IA à haut risque soient conçus pour que des personnes puissent les contrôler réellement, et le RGPD donne des droits face aux décisions prises uniquement par des moyens automatisés. Demandez à votre conseil juridique ce qui s'applique à vous."
---

Un agent IA qui écrit un brouillon, on l'accepte facilement. Le jour où il peut envoyer l'e-mail, payer la facture ou répondre au client, une question arrive avec lui : qui dit oui avant qu'il agisse ?

C'est ce que veut dire **human in the loop** (HITL), en français « l'humain dans la boucle ». Un agent IA s'arrête et attend une personne avant de faire une action qui compte. Vous choisissez où placer les arrêts, qui valide, et ce que l'agent peut faire seul.

Ajouter un arrêt est facile. Le placer au bon endroit, voilà le vrai travail. Avec trop peu d'arrêts, une erreur part. Avec trop d'arrêts, plus personne ne les lit. Ce guide montre où ils ont leur place, qui doit répondre, et comment demander pour qu'une personne décide en quelques secondes.

<figure>
<img src="/media/blog/five-ways/fr-human.svg" alt="L'humain dans la boucle : deux agents IA préparent le travail, il s'arrête, une personne dit oui, et l'agent suivant continue." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

## Ce que « human in the loop » veut dire, pour des agents IA

L'expression est plus ancienne que les agents IA. En apprentissage automatique, elle désigne souvent les personnes qui annotent des données ou corrigent un modèle pendant qu'il apprend. Ce n'est pas notre sujet.

Nous parlons ici d'agents qui agissent. Un agent, ou [un système multi-agents](/fr/blog/what-is-a-multi-agent-system/), réunit des informations, prépare un résultat, et peut utiliser des outils qui ont des effets réels : un e-mail envoyé, un paiement fait, une fiche modifiée. L'humain dans la boucle est la règle qui dit : à cet endroit, le travail s'arrête, et une personne décide.

## Pourquoi garder une personne dans la boucle

Il y a trois raisons, et aucune ne dépend de la qualité de l'IA.

La première : une IA peut se tromper avec assurance. Elle n'hésite pas comme une personne qui doute. Un arrêt au bon endroit attrape l'erreur avant qu'elle sorte de chez vous.

La deuxième : certaines décisions reviennent à des personnes. Refuser un candidat, refuser un remboursement, valider un paiement : quelqu'un doit pouvoir en répondre.

La troisième : la confiance. On accepte un système qu'on peut corriger. Un système qui agit seul est arrêté après sa première erreur sérieuse.

## In the loop, on the loop, out of the loop

<figure>
<img src="/media/blog/hitl/fr-in-on-out.svg" alt="Où se tient la personne : in the loop, le travail attend sa réponse ; on the loop, elle regarde et peut l'arrêter ; out of the loop, elle vérifie les résultats après coup." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Il y a trois places pour une personne autour d'un agent IA. Ce ne sont pas des niveaux de qualité. Chacune correspond à un type de risque.

| | Ce que fait la personne | L'agent | Convient pour |
|---|---|---|---|
| **In the loop** (dans la boucle) | Valide, choisit ou complète avant que l'agent continue | attend la réponse | Les actions qu'on ne peut pas annuler ou qui touchent quelqu'un : envoyer, payer, publier, décider pour une personne |
| **On the loop** (au-dessus) | Regarde ce que fait l'agent et peut intervenir ou l'arrêter | agit seul | Le travail qu'on peut corriger après : brouillons, tri, résumés internes |
| **Out of the loop** (en dehors) | Rien pendant le travail ; vérifie les résultats de temps en temps | agit seul | Les étapes de routine sans effet durable : lire, réunir, mettre en forme |

La plupart des systèmes réels mélangent les trois. Une équipe d'agents peut réunir et rédiger sans personne, trier sous le regard de quelqu'un, et s'arrêter pour un accord avant que quoi que ce soit ne parte. La suite de ce guide porte sur ce dernier type d'arrêt.

## Les trois sortes d'arrêt

<figure>
<img src="/media/blog/hitl/fr-three-stops.svg" alt="Les trois sortes d'arrêt, telles qu'une personne les reçoit : valider ce que l'agent a préparé, choisir entre trois options, ou compléter ce qui manque." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Tous les arrêts ne sont pas des validations.

Parfois l'agent vous demande de **valider** : « Voici ce que j'ai préparé. Je continue ? » C'est la réponse à un client, prête à partir.

Parfois il vous demande de **choisir** : « Voici les options. Laquelle ? » Trois hôtels, et vous en prenez un.

Et parfois il vous demande de **compléter** : « Il me manque quelque chose. Pouvez-vous m'aider ? » Un document qu'il n'a pas pu lire, par exemple. C'est la sorte d'arrêt qu'on oublie, et l'une des plus utiles. Un système qui dit « je n'ai pas pu lire ce fichier » est bien plus sûr qu'un système qui devine ce que le fichier contenait.

## Où placer les arrêts, et où ne pas en mettre

Placez un arrêt partout où la réponse à l'une de ces questions est oui.

Peut-on l'annuler ? Envoyer un message, faire un paiement, publier une page, supprimer une fiche : si on ne peut pas, une personne valide d'abord. Est-ce que cela touche quelqu'un ? Une décision sur un candidat, un client ou un salarié mérite une personne. Est-ce que cela engage de l'argent ou l'organisation, comme un devis, une commande ou une réponse contractuelle ? L'IA est-elle peu sûre, parce que le cas sort de l'ordinaire ? Manque-t-il quelque chose, comme un fichier illisible ou deux informations qui se contredisent ?

Partout ailleurs, il ne faut pas d'arrêt, et c'est tout aussi important. Si une personne doit valider chaque étape, l'équipe ne fait gagner aucun temps, et les demandes ne sont plus lues. Réunir des informations, lire des documents, comparer, rédiger, mettre en forme : ces étapes doivent tourner sans interruption. Leur résultat sera de toute façon jugé à l'arrêt suivant.

Voici un test simple. Si la personne dirait oui presque à chaque fois sans regarder, l'arrêt est au mauvais endroit.

## L'agent qui prépare n'est pas celui qui décide

Dans une équipe d'agents, chaque membre a ses propres autorisations. C'est votre première protection, avant toute validation. L'agent qui prépare un paiement peut être le seul à toucher à l'outil de paiement. L'agent qui vérifie ne peut que lire. Aucun membre n'a plus d'accès que son métier n'en demande.

La validation vient en plus, et elle est toujours celle d'une personne. Un agent IA ne valide pas sa propre action, et la « validation » d'un autre agent est une relecture, pas une décision.

Choisissez la personne avec le même soin. Un remboursement est validé par quelqu'un qui a le droit d'en accorder, un paiement par quelqu'un qui a le droit de le signer. La validation suit les rôles que vous avez déjà, pas la disponibilité du moment. Nommez une personne pour chaque arrêt, et quelqu'un qui prend le relais en son absence. Une demande envoyée à « l'équipe » n'appartient à personne.

## À quoi cela ressemble en pratique

Prenez une facture. Elle arrive, et un agent la lit. Sous un certain montant, le travail continue seul. Au-dessus, le travail s'arrête et la Finance valide avant tout paiement. Puis la personne qui a fait la demande est prévenue. Dans Agentivity, c'est une étape de validation dans [une automatisation](/fr/workflows/), placée là où l'argent est engagé.

<figure>
<img src="/media/studio-workflow-approval.webp" width="1640" height="549" alt="Une automatisation dans Agentivity : une facture est reçue et lue, une condition vérifie le montant, et au-dessus le travail attend l'accord de la Finance avant de prévenir le demandeur." loading="lazy" />
<figcaption>Une étape de validation dans une automatisation : la Finance ne valide que les factures au-dessus du montant fixé.</figcaption>
</figure>

Un arrêt peut aussi être un choix, dans une application. Dans [Trip Agency](/apps/trip-agency/) (en anglais), une équipe de spécialistes prépare un voyage avec le conseiller d'une agence. Elle ne réserve jamais seule. L'application montre les vols, les hôtels et le dîner sous forme de cartes, et le conseiller choisit chacun avec son client.

<figure>
<video controls muted loop playsinline preload="none" poster="/media/apps/trip-agency/trip-agency-poster.webp" width="1024" height="768">
<source src="/media/apps/trip-agency/trip-agency.mp4" type="video/mp4" />
</video>
<figcaption>Trip Agency : l'équipe propose, le conseiller et le client choisissent. Les vols, les hôtels, les prix et les réservations sont inventés pour cette démonstration.</figcaption>
</figure>

Et un arrêt peut venir avant le début du travail. Dans [l'exemple Shopping Lab](/fr/solutions/product-compare-team/), un membre transforme une envie vague en brief précis et le fait confirmer par l'acheteur avant que les autres commencent. Deux lignes à confirmer, et l'équipe ne cherche pas longtemps dans la mauvaise direction. Dans [l'exemple du tri de CV](/fr/solutions/cv-screener/), les cas clairs sont triés et les cas douteux vont à un recruteur : nous le décrivons dans [tri de CV par IA : garder le recruteur aux commandes](/fr/blog/ai-cv-screening/).

## La question doit arriver là où la personne travaille

Un arrêt n'est utile que si quelqu'un y répond. La question va donc là où cette personne travaille déjà, sans lui faire ouvrir un outil de plus.

Dans Agentivity, une demande d'accord peut arriver de quatre manières : dans l'application que la personne utilise, par e-mail, sur Slack, ou dans un formulaire. Le travail attend la réponse, puis reprend là où il s'était arrêté.

Choisissez le canal selon la personne qui doit répondre et le délai. Un recruteur qui relit les candidatures deux fois par jour est bien servi par l'e-mail. Un chef d'équipe qui doit débloquer quelque chose rapidement l'est mieux par Slack.

## Une bonne demande se traite en quelques secondes

<figure>
<img src="/media/blog/hitl/fr-approval-request.webp" alt="Une demande de validation dans Agentivity, en anglais : un remboursement hors délai de retour, avec les faits et deux choix, refuser ou approuver." width="1610" height="828" loading="lazy" decoding="async" />
<figcaption>Une demande de validation telle que la personne la voit. Capture du produit, dont l'interface est en anglais. Le client, la commande et les montants sont des données de démonstration.</figcaption>
</figure>

Une personne doit pouvoir décider sans rien ouvrir d'autre. Une bonne demande dit ce qui est proposé, en une phrase. Elle dit pourquoi, avec les deux ou trois faits qui y ont mené. Elle dit ce qui se passe ensuite si la réponse est oui. Et elle donne les choix : valider, refuser, ou corriger.

Comparez deux demandes.

*Faible :* « Merci de valider le candidat 42. »

*Meilleure :* « Proposition : refus. Raison : le poste demande cinq ans d'expérience en paie, le CV en montre un. Validez le refus, envoyez plutôt en entretien, ou relisez le CV. »

La seconde se traite tout de suite. Et on peut ne pas être d'accord avec elle, ce qui est tout l'intérêt.

## Quatre erreurs qui rendent la validation inutile

La première est **la fatigue de validation**. Trop de demandes, toutes pareilles, et les gens cliquent oui sans lire. Quand une personne valide presque tout, l'arrêt est au mauvais endroit ou le seuil est trop bas. Moins de demandes, et de meilleures, règlent le problème.

La deuxième est **valider sans les raisons**. Une note ou un verdict sans explication ne peut pas être vérifié. On ne peut que lui faire confiance, ou non.

La troisième est **l'absence de correction possible**. Si les seuls choix sont oui et non, les gens disent oui pour ne pas refaire le travail eux-mêmes. Proposez un moyen d'ajuster.

La quatrième est **personne en particulier** : la demande qui part à toute une équipe et que chacun laisse à un autre.

## Comment relâcher la boucle avec le temps

Commencez strict, puis relâchez là où les résultats le permettent.

Les premières semaines, validez tout. Vous apprenez où les agents IA sont fiables. Ensuite, ne validez que les cas douteux, quand les cas clairs se sont montrés justes assez souvent : pour ceux-là, la personne passe de « in the loop » à « on the loop ». Après cela, vérifiez régulièrement un échantillon de ce qui tourne seul, pour voir que cela reste juste.

Ne relâchez jamais les arrêts sur ce qu'on ne peut pas annuler ni sur les décisions qui concernent des personnes. Ils ne sont pas là parce que l'IA est faible. Ils sont là parce que quelqu'un doit répondre de la décision.

Gardez aussi une trace. Dans Agentivity, chaque étape d'une exécution est enregistrée : vous voyez ce qui a tourné, quand et pourquoi.

## Ce que dit la loi

Dans l'Union européenne, le règlement sur l'IA (règlement (UE) 2024/1689, adopté en juin 2024) consacre un article entier à ce sujet : l'article 14, « Contrôle humain ». Il s'applique aux systèmes d'IA à haut risque, comme certains usages dans le recrutement, le crédit ou les services essentiels. Ils doivent être conçus pour que des personnes puissent les contrôler réellement pendant leur utilisation.

Entre autres, les personnes responsables doivent pouvoir ignorer, annuler ou inverser le résultat du système, et l'arrêter en sécurité (article 14, paragraphe 4, points d et e). L'article 14 demande aussi qu'elles restent conscientes du risque de trop se fier au résultat, que le texte appelle le biais d'automatisation. La fatigue de validation en est une forme.

Tous les agents IA ne sont pas des systèmes à haut risque, et ceci n'est pas un conseil juridique. L'article reste pourtant une bonne liste de contrôle pour tout agent qui agit sur des personnes ou sur de l'argent. Source : [règlement (UE) 2024/1689, article 14, sur EUR-Lex](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/fra).

## Une liste à vérifier avant la mise en service

- Chaque action qu'on ne peut pas annuler est précédée d'une validation.
- Chaque décision qui concerne une personne peut être relue par une personne.
- Le système demande quand une information manque ou est illisible, et ne devine pas.
- Chaque demande dit ce qui est proposé, pourquoi, et ce qui se passe ensuite.
- Chaque arrêt a un responsable nommé, avec le bon rôle, et un remplaçant.
- Chaque agent a seulement les accès que son métier demande.
- Les étapes de routine tournent sans interruption.

## Confiez la routine, gardez les décisions

L'humain dans la boucle ne ralentit pas vos agents. C'est ce qui vous permet de leur confier un vrai travail : la routine tourne seule, et votre attention va aux quelques moments où une erreur coûterait.

Les arrêts fonctionnent de la même manière quelle que soit la forme de l'équipe : voyez [les 5 façons d'orchestrer des agents IA](/fr/blog/how-ai-agents-work-together/). Et quand vous serez prêt à placer les vôtres, commencez par [les équipes IA dans Agentivity](/fr/teams/).
