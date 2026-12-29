---
title: "Qu'est-ce qu'un système d'exploitation agentique, et quand en avez-vous besoin ?"
seoTitle: "Agentic OS (système d'exploitation agentique) : définition"
description: "Ce qu'est un système d'exploitation agentique (OS agentique ou AI OS), de quoi il est fait, couche par couche, et quand vous en avez besoin."
pubDate: 2026-12-28
updated: 2026-12-29
author: "Agentivity Team"
tags: ["basics", "teams"]
thumb: "/media/blog/thumbs/fr-what-is-an-agentic-operating-system.jpg"
image: "/media/blog/agentic-os/fr-os-cover.png"
imageAlt: "Qu'est-ce qu'un système d'exploitation agentique ? Une tour de cinq étages : noyau, briques, lieu de travail, votre organisation, applications agentiques sur mesure. Les collaborateurs et les utilisateurs entrent par le côté. Vos logiciels et les agents d'autres entreprises se relient au noyau."
lang: fr
faq:
  - q: "Qu'est-ce qu'un système d'exploitation agentique ?"
    a: "Un système d'exploitation agentique, ou OS agentique (agentic OS en anglais), est le logiciel sur lequel tournent vos agents IA et vos automatisations. Il les lance, leur donne ce dont ils ont besoin, contrôle ce qu'ils peuvent faire et les relie à vos logiciels et aux personnes."
  - q: "Un AI OS est-il la même chose qu'un système d'exploitation agentique ?"
    a: "Souvent, oui, mais « AI OS » est un nom plus large : on l'emploie aussi pour un ordinateur ou un téléphone où l'IA est intégrée. Un système d'exploitation agentique est en général le logiciel qui fait tourner plusieurs agents et qui les contrôle."
  - q: "Qui a besoin d'un système d'exploitation agentique ?"
    a: "Toute personne qui a plusieurs agents et automatisations à faire travailler ensemble : un indépendant, une agence, une petite entreprise ou un grand groupe. Avec un seul agent et un seul logiciel, vous n'en avez pas encore besoin."
  - q: "Quelle est la différence entre un agent IA et un système d'exploitation agentique ?"
    a: "Un agent fait une partie du travail. Le système d'exploitation agentique décide quand cet agent commence, ce qu'il reçoit, ce qu'il peut utiliser et qui continue après lui."
  - q: "Quelles sont les cinq couches d'un système d'exploitation agentique ?"
    a: "Le noyau lance les agents et les contrôle. Les briques sont les éléments avec lesquels vous construisez. Le lieu de travail est l'endroit où l'on demande, construit et suit. Votre organisation contient ce que vous avez construit. Les applications agentiques sur mesure donnent à un usage son propre écran."
  - q: "Un système d'exploitation agentique remplace-t-il mes logiciels ?"
    a: "Non. Vos logiciels restent, et ils gardent les données officielles. Vous les connectez à la plateforme, et vous choisissez ce que chaque agent peut y faire."
  - q: "Mes agents IA peuvent-ils travailler avec ceux de quelqu'un d'autre ?"
    a: "Oui, avec un protocole ouvert comme A2A. Chaque partenaire doit avoir une identité connue et des droits limités, et ce qu'il envoie doit être traité comme une information, jamais comme un ordre. Agentivity prend en charge A2A dans les deux sens, avec les plans Business et Enterprise."
---

**Un système d'exploitation agentique, ou OS agentique (*agentic OS* en anglais), est le logiciel sur lequel tournent vos agents IA et vos automatisations. Il les lance, leur donne ce dont ils ont besoin, contrôle ce qu'ils peuvent faire et les relie à vos logiciels et aux personnes.**

Vous utilisez un système d'exploitation tous les jours, sur votre ordinateur ou votre téléphone. Il lance vos programmes, leur ouvre vos fichiers et évite qu'ils se gênent les uns les autres. Vous n'y pensez que le jour où il ne marche plus. Un système d'exploitation agentique fait le même travail, et les programmes sont des agents.

Vous le connaissez peut-être sous un autre nom. Beaucoup de gens disent « AI OS » ou « système d'exploitation IA », et ils parlent souvent de la même chose. Mais ces noms sont plus larges : on les emploie aussi pour un ordinateur ou un téléphone où l'IA est intégrée. Dans cet article, nous parlons du logiciel sur lequel tournent plusieurs agents, et qui contrôle ce qu'ils peuvent faire.

En avez-vous besoin ? Avec un seul agent, non. Vous lui donnez une tâche, vous lisez sa réponse, et cela suffit. La question vient plus tard, quand vous en avez cinq ou six et que vous passez votre temps entre eux : vous copiez une réponse ici, vous la réexpliquez là, et vous vérifiez que rien n'a été oublié. Cela arrive à un indépendant comme à un directeur qui a six départements.

## Pourquoi des agents dispersés finissent par ne plus marcher

Quand chacun crée ses agents de son côté, chaque agent peut être bon, et l'ensemble se passe mal quand même. Rien ne relie les agents, chacun a ses propres règles, et personne ne voit ce qui tourne. C'est le cas dans une entreprise où chaque employé fabrique ses agents. C'est aussi le cas si vous êtes seul et que vous ajoutez un agent après l'autre.

Vous reconnaîtrez sans doute certains de ces problèmes :

- **Le travail s'arrête au milieu.** Chaque agent fait sa partie, et c'est vous qui portez le résultat au suivant.
- **Le même agent existe plusieurs fois.** Chacun fait le sien pour le même travail, avec des règles différentes. La réponse dépend donc de la personne qui demande.
- **Il n'y a pas de processus officiel.** La façon de faire le travail est cachée dans les prompts de chacun.
- **Personne ne voit ce qui tourne.** Vous ne savez pas ce que coûtent vos agents, s'ils travaillent bien, ni quand l'un d'eux échoue.

Avec un ou deux agents, on peut vivre avec cela. Avec cinquante, les personnes et les agents travaillent en silos. Plus personne ne comprend comment le travail se fait, ni s'il existe une meilleure façon de le faire.

Un système d'exploitation agentique résout ces problèmes de trois façons.

**Il centralise.** Vos agents, vos automatisations, vos documents et les connexions à vos logiciels sont au même endroit. Le travail peut donc passer d'un agent à l'autre, du début à la fin.

**Il standardise.** Vous avez une façon officielle de faire chaque travail. Vous construisez un agent une fois, et il sert à tous ceux qui en ont besoin. Quand vous l'améliorez, tout le monde reçoit la meilleure version. Et chacun peut encore essayer ses propres idées, dans [un espace à lui](/fr/docs/administration/people-groups-roles-spaces/).

**Il vous montre tout.** Vous voyez ce qui a tourné, combien de temps cela a pris, ce que cela a consommé et ce qui a échoué, jusqu'à la moindre étape.

C'est ainsi que vous gardez le contrôle de l'ensemble, même quand il grandit. Nous ne voulons pas vous promettre de la magie : quelqu'un doit toujours choisir la version officielle et regarder ce qui a échoué. Mais quand il est bien géré, votre travail devient plus cohérent, plus propre et meilleur à chaque amélioration.

Ouvrons donc ce système et regardons à l'intérieur. Il a cinq couches, celles de la figure plus haut. Nous commençons par le bas, avec celle que vous ne voyez jamais et dont toutes les autres ont besoin.

## Couche 0. Le noyau, là où tout commence

Regardez un agent quand personne ne lui demande rien. Il ne fait rien. Il ne sait pas qu'un client vient d'écrire, ni qu'un autre agent a terminé sa partie il y a dix minutes. Il faut que quelque chose le réveille, lui donne le travail et reprenne le résultat. **C'est à cela que sert le noyau : il lance vos agents, passe le travail de l'un à l'autre et garde chacun dans ses limites.**

Sans lui, c'est vous qui le faites. Vous ouvrez une deuxième fenêtre et vous y collez ce que le premier agent a écrit. Avec le noyau, le résultat va directement à celui qui prend la suite, et ce n'est pas toujours un agent. Pour vérifier un montant, une règle fixe vaut mieux, car elle donne la même réponse à chaque fois. Pour signer, vous voulez une personne.

Mais une personne ne répond pas en une seconde. Votre accord arrivera peut-être vendredi, ou dans une semaine. Que devient le travail en attendant ? Le noyau garde tout ce qui est déjà fait, et reprend à cet endroit quand la réponse arrive.

Tout ne se passera pas toujours bien, et nous préférons vous le dire maintenant. Un jour, un logiciel ne répondra pas, ou un modèle refusera une demande. Le pire système est celui qui ne dit rien et continue avec un mauvais résultat, jusqu'à ce qu'un client vous le signale. Ici, si vous n'avez rien prévu pour cet échec, le travail s'arrête, et vous pouvez lire où et pourquoi.

<figure>
<a href="/media/blog/agentic-os/fr-kernel-tower.svg?v=1" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><picture><source media="(max-width: 700px)" srcset="/media/blog/agentic-os/fr-kernel-tower-mobile.webp?v=1" data-anim="/media/blog/agentic-os/fr-kernel-tower-mobile.svg?v=1" width="560" height="726" /><img src="/media/blog/agentic-os/fr-kernel-tower.webp?v=1" data-anim="/media/blog/agentic-os/fr-kernel-tower.svg?v=1" alt="Une tour de contrôle dans la nuit, marquée Noyau, commande trois avions, marqués Agent. L'un décolle, un autre passe dans le ciel, et le troisième attend l'ordre au sol. Un faisceau relie la tour à chaque avion." width="1000" height="560" loading="lazy" decoding="async" /></picture></a>
<figcaption>Un agent travaille dans les limites que vous fixez, sous les ordres du noyau.</figcaption>
</figure>

Peut-on faire confiance à un agent avec tout cela ? Oui, tant que ce n'est pas lui qui surveille ses propres limites. Vous pouvez écrire « ne promets jamais de date de livraison » dans ses instructions, et il obéira en général, mais pas à chaque fois. C'est donc la plateforme qui tient les limites. Un agent n'a que l'autonomie que la plateforme lui permet : il peut utiliser les outils que vous lui avez donnés, et rien d'autre. Vous pouvez aussi ajouter un garde-fou : il lit ce que l'agent reçoit ou écrit, et bloque ce que vous avez interdit. Il n'arrête que ce à quoi vous avez pensé. Gardez donc une personne là où une erreur coûterait cher.

Et quand quelqu'un vous demande pourquoi il a reçu cette réponse, vous ouvrez la trace. Vous voyez qui a lancé le travail, ce que chaque agent a reçu et ce qu'il a écrit, étape par étape.

Le noyau doit aussi parler à des choses qu'il n'a pas fabriquées : vos outils, vos écrans, les agents des autres. Si chacun avait sa propre langue, chaque connexion serait un nouveau projet. Il existe donc des langues communes, qu'on appelle des protocoles. Trois comptent ici :

- **[MCP](https://modelcontextprotocol.io/docs/getting-started/intro), pour les outils.** Seul, un agent ne sait qu'écrire du texte. Avec MCP, il peut utiliser un outil que quelqu'un d'autre a fait, chercher dans un logiciel ou ajouter une ligne à une table.
- **[A2A](https://a2a-protocol.org/latest/), pour les autres agents.** Si votre fournisseur a un agent qui connaît les dates de livraison, le vôtre peut lui poser la question. Aucun des deux ne voit les instructions de l'autre.
- **[AG-UI](https://docs.ag-ui.com/introduction), pour l'écran.** Un long texte n'est pas toujours la meilleure réponse. Avec AG-UI, l'agent peut vous montrer un formulaire ou quelques choix, et vous répondez là.

<figure>
<a href="/media/blog/agentic-os/three-connections.svg?v=5" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><picture><source media="(prefers-reduced-motion: reduce) and (max-width: 700px)" srcset="/media/blog/agentic-os/three-connections-mobile.webp?v=5" width="800" height="900" /><source media="(prefers-reduced-motion: reduce)" srcset="/media/blog/agentic-os/three-connections.webp?v=5" width="1000" height="560" /><source media="(max-width: 700px)" srcset="/media/blog/agentic-os/three-connections-mobile.svg?v=5" width="800" height="900" /><img src="/media/blog/agentic-os/three-connections.svg?v=5" alt="Un agent et ses trois connexions : MCP vers des outils, A2A vers un autre agent, AG-UI vers l'écran où travaille une personne." width="1000" height="560" loading="lazy" decoding="async" /></picture></a>
<figcaption>Un agent a besoin de trois connexions : vers ses outils, vers d'autres agents et vers les personnes.</figcaption>
</figure>

Et si vous voulez le détail, voici ce que vous trouvez dans le noyau, pièce par pièce :

| Dans le noyau | Ce que cela fait |
|---|---|
| **[Orchestration](/fr/orchestration/)** | Fait avancer les étapes, dans l'ordre ou en même temps, attend et reprend |
| **Déclencheurs** | Lancent le travail à une heure fixe, ou quand quelque chose se passe dans un logiciel |
| **Droits** | Disent ce que chaque personne, chaque clé et chaque agent peut utiliser |
| **Garde-fous et limites** | Bloquent ce qui ne doit ni entrer ni sortir, et arrêtent un travail trop long |
| **[Observabilité](/fr/monitoring/)** | Enregistre chaque étape, avec ses erreurs, sa durée et ses tokens |
| **Modèles** | Relient plusieurs fournisseurs d'IA, et vous en choisissez un pour chaque agent |
| **Connecteurs** | Lisent et écrivent dans les logiciels que vous utilisez déjà |
| **Protocoles** | Relient les outils, les autres agents et les écrans, avec MCP, A2A et AG-UI |
| **Mémoire** | Garde les conversations, les fichiers et les tables, et retrouve un texte par son sens |

## Couche 1. Les briques, ce avec quoi vous construisez

Un noyau tout seul, c'est un ordinateur sans programmes. Tout est prêt, et il n'y a rien à lancer. **La couche 1 vous donne les pièces : agents, équipes, automatisations, données et formulaires.** Vous faites une pièce une fois, vous l'utilisez partout où vous en avez besoin, et votre prochain projet ne part pas d'une page blanche.

Quelle pièce choisir ? Beaucoup de gens prennent un agent pour tout, et c'est là que nous vous dirions d'attendre un peu. Si vous pouvez écrire les étapes sur une feuille, il vous faut une automatisation. Elle fait les mêmes étapes dans le même ordre, à chaque fois. Ne mettez un agent qu'à l'étape où il faut lire et juger. Et le jour où cet agent a trop à faire, n'allongez pas ses instructions. Donnez le travail à plusieurs agents, avec une seule tâche chacun, et vous avez [une équipe](/fr/blog/what-is-a-multi-agent-system/).

Il faut ensuite choisir qui décide de l'ordre, vous ou un agent. Vous pouvez le fixer vous-même, et les étapes ne changent jamais. Vous pouvez aussi le laisser à un manager, un agent qui lit la demande, appelle un spécialiste, regarde sa réponse et choisit la suite. Il sait traiter une demande que vous n'aviez pas prévue. Mais deux demandes proches peuvent être traitées de deux façons différentes, et vous devrez vérifier son travail plus souvent. Nous commencerions par l'ordre fixe. Et il existe [cinq façons de faire travailler une équipe](/fr/docs/teams/choose-how-a-team-works/) quand vous en voulez plus.

Et ce que vous êtes seul à savoir ? Un modèle connaît beaucoup de choses sur le monde, et il n'a jamais vu votre grille tarifaire. Si vous collez vos règles dans chaque prompt, un jour vous en corrigerez un et vous oublierez les autres. Écrivez-les une fois, dans des documents et des tables que vos agents peuvent lire. Des chercheurs de SAP [proposent la même idée](https://arxiv.org/abs/2607.03228) : une seule mémoire commune, contrôlée par des personnes. Ils ne l'ont testée que sur un petit processus. Ce n'est donc pas une preuve, mais l'idée nous paraît juste.

Le modèle est lui aussi une pièce, et vous voudrez en changer, car le meilleur pour votre travail ne le restera pas toujours. Chaque agent a le sien. Vous pouvez donc changer le modèle d'un agent sans toucher aux autres. Comment saurez-vous que le nouveau est meilleur ? Gardez quelques cas dont vous connaissez la bonne réponse, et [refaites tourner votre prompt dessus](/fr/docs/prompts/test-and-improve-a-prompt/) avant de décider.

| Brique | Ce que vous en faites |
|---|---|
| **Agents** | Confier une tâche à un modèle d'IA, avec des instructions et des outils |
| **Équipes** | Faire travailler plusieurs agents sur la même demande |
| **Automatisations** | Fixer les étapes, avec ou sans agent à l'intérieur |
| **Connaissances et tables** | Écrire une seule fois ce que vos agents doivent savoir |
| **Prompts et cas de test** | Vérifier une instruction après chaque changement |
| **Formulaires et validations** | Demander à une personne un détail ou une décision |
| **Templates** | Partir de quelque chose qui marche déjà |

## Couche 2. Le lieu de travail, là où les gens entrent

Jusqu'ici, vous n'avez pas vu un seul écran. Qui utilise tout cela, et où ? L'un veut seulement une réponse. Un autre veut améliorer un agent. Un troisième doit comprendre pourquoi quelque chose a échoué. Si vous leur donnez à tous le même écran, il ne conviendra à personne. **La couche 2 est donc un lieu de travail avec plusieurs pièces, et chacun va dans celle dont il a besoin.**

La plupart des gens n'ont besoin que de la première. Dans Agentivity, elle s'appelle [le Desk](/fr/docs/desk/how-the-desk-works/). Vous écrivez ce que vous voulez, ou vous lancez un processus que quelqu'un a préparé, et vous suivez le travail jusqu'au résultat. Cela, tout le monde s'y attend. Ce qu'on oublie, c'est l'autre sens : vos agents aussi ont besoin de vous. Un paiement attend votre accord, ou il manque un détail. Quand ces questions arrivent dans une boîte mail, entre deux newsletters, le travail s'arrête jusqu'à ce que quelqu'un les trouve. Dans le Desk, elles sont réunies dans une seule liste. Vous répondez, et le travail continue.

[Le Desk](/fr/desk/) est généraliste : il prend tous les types de demandes et, dans la plupart des cas, il suffit. Il est inclus à partir du plan Pro. Chaque département peut aussi y avoir sa propre page, [un cockpit](/fr/docs/desk/build-a-cockpit/), avec ses agents, ses chiffres et les questions qui attendent une réponse. Vous le faites vous-même, sans développeur. Et quand un usage demande sa propre application, vous pouvez en connecter une que vous avez déjà, ou en créer une nouvelle, une VibeApp. Les mêmes agents travaillent derrière, et la couche 4 montre ce que cela change.

Pour construire, vous allez dans une autre pièce, le studio. Vous y assemblez les briques de la couche 1, vous les essayez, et vous choisissez ce que les autres trouveront dans le Desk. Quelqu'un qui n'a que le Desk ne peut pas modifier un agent : vous pouvez donc inviter du monde sans crainte.

Et qui surveille l'ensemble ? Pour cela, il y a [le monitoring](/fr/docs/monitoring/what-monitoring-shows/). Il dessine une carte de vos agents et de vos automatisations, avec ce qui a échoué, ce qui était lent et ce que chacun a consommé. Vous fixez une limite, et une alerte vous écrit quand elle est dépassée. L'alerte vous prévient, elle n'arrête pas le travail : cette décision reste la vôtre. Disons-le clairement : cette carte de tout l'espace de travail et ses alertes viennent avec les plans Business et Enterprise. Avec un plan plus petit, vous ouvrez une exécution et vous la lisez étape par étape.

| Lieu | Vous y allez pour |
|---|---|
| **Le Desk** | Demander, répondre, suivre le travail et retrouver les résultats |
| **Vos propres applications** | Utiliser les mêmes agents depuis une application, un site ou un assistant IA |
| **Le studio** | Construire, essayer et corriger |
| **Le monitoring** | Voir l'ensemble et trouver ce qui a échoué |
| **L'administration** | Décider qui entre, et ce que chacun peut faire |

## Couche 3. Votre organisation, ce qui tourne chaque jour

Les trois premières couches sont les mêmes pour tout le monde. Celle-ci est la vôtre, car elle décrit votre façon de travailler. **Vous y trouvez tout ce que vous avez construit et qui tourne chaque jour : vos agents, vos automatisations et vos données, rangés dans des espaces.** Un espace peut être un département, un projet ou un client.

On pourrait y voir une simple façon de ranger dans des dossiers. Une situation montre ce que cela change.

Quelqu'un près de vous a fait un très bon agent, et vous avez besoin de son résultat pour votre propre travail. Que faites-vous ? Vous écrivez à cette personne. Elle lance l'agent quand elle a une minute, et elle vous envoie le texte. Vous le collez dans le vôtre. Les deux agents sont excellents, et entre eux il y a deux personnes, deux messages et une attente. Et si cette personne est en vacances, vous attendez une semaine.

C'est ce qui arrive quand un agent vit dans le compte de la personne qui l'a créé. Elle seule peut s'en servir.

Sur la plateforme, un agent appartient à l'espace, et non à son auteur. Si vous avez le droit de construire dans cet espace, vous le mettez dans votre équipe ou votre automatisation, sans copie et sans demander de mot de passe. Le noyau fait alors ce qu'il fait toujours. Il prend le résultat de votre agent, le donne à l'autre et rapporte la réponse. L'autre agent travaille avec ses propres connexions, jamais avec les vôtres, et vous pouvez suivre l'exécution. Son auteur peut être en vacances, ou être parti. Le travail passe.

Faut-il alors tout ouvrir à tout le monde ? Vous ne voulez pas que les salaires soient au même endroit que les offres commerciales, et c'est pour cela qu'il existe des espaces séparés. L'agent d'un espace ne peut pas appeler l'agent d'un autre. Si vous décidez que deux d'entre eux doivent travailler ensemble, vous ouvrez une porte, et une seule. Le premier agent écrit au second par A2A, le même protocole que pour votre fournisseur, avec une clé qui n'ouvre que ce que vous avez choisi. Il reçoit la réponse, et rien de ce qu'il y a derrière. Il faut le plan Business ou Enterprise pour cette porte, et au moins le plan Pro pour avoir plusieurs espaces.

<figure>
<a href="/media/blog/agentic-os/fr-spaces-diagram.svg?v=1" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><picture><source media="(max-width: 700px)" srcset="/media/blog/agentic-os/fr-spaces-diagram-mobile.svg?v=1" width="480" height="846" /><img src="/media/blog/agentic-os/fr-spaces-diagram.svg?v=1" alt="Trois espaces : Ventes, Finance et RH. Dans chacun, trois agents sont reliés entre eux. Un seul lien, avec une clé, va des Ventes à la Finance. Les RH n'ont aucun lien avec les autres." width="1000" height="500" loading="lazy" decoding="async" /></picture></a>
<figcaption>Dans un espace, le travail circule librement. Entre deux espaces, vous ouvrez une seule porte.</figcaption>
</figure>

| Dans votre organisation | Ce que cela change pour vous |
|---|---|
| **Espaces** | Chaque département, projet ou client a son propre endroit |
| **Agents et équipes** | Ils appartiennent à l'espace, et restent quand une personne part |
| **Automatisations** | Chaque processus a sa version officielle |
| **Données** | Vos documents et vos tables, à côté des agents qui s'en servent |
| **Connexions** | Vous choisissez si un logiciel est ouvert à tous les espaces ou à un seul |

## Couche 4. Les applications agentiques sur mesure, un usage et un écran

Vos clients n'ouvriront jamais votre studio, et ils n'ont pas à savoir qu'il existe. Ils veulent réserver, commander ou demander une réparation. **La couche 4 est pour eux : des applications faites pour un usage, avec vos agents derrière l'écran.**

Dans une application ordinaire, vous apprenez où cliquer. Ici, vous dites ce que vous voulez avec vos mots, et l'application montre ce dont cette demande a besoin : quelques choix, un formulaire, un prix à accepter. Nous appelons cela une [VibeApp](/fr/docs/vibeapps/what-a-vibeapp-is/). Derrière, rien de nouveau. Les agents sont ceux de la couche 3, et le noyau leur donne les mêmes limites.

Est-ce pour tout le monde ? Non. L'application elle-même demande un développeur. Mais vous pouvez commencer sans lui, et sans aucune connaissance technique : avec le Desk, vous pouvez faire un cockpit pour un département ou pour un usage. Vous posez les blocs sur une page, un champ pour demander, un bouton qui lance un processus, un tableau avec vos chiffres, et elle porte votre marque. La VibeApp, c'est pour le jour où il vous en faut plus.

| Pour qui | Ce que vous pouvez leur donner |
|---|---|
| **Vos clients** | Un endroit pour demander, choisir et suivre, à votre marque |
| **Vos collègues** | Un écran pour une tâche, sans le reste |
| **Votre marché** | Un produit que vous vendez |

## Ce qui reste dehors

Faut-il tout faire entrer dans ce système ? Non. Votre boîte mail, votre agenda et votre logiciel de comptabilité restent où ils sont. Si vous travaillez dans une entreprise, votre ERP et votre CRM restent aussi. Ils gardent les données officielles, et c'est là qu'un auditeur ira regarder.

<figure>
<a href="/media/blog/agentic-os/fr-erp-crm-diagram.svg?v=1" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><picture><source media="(max-width: 700px)" srcset="/media/blog/agentic-os/fr-erp-crm-diagram-mobile.svg?v=1" width="480" height="700" /><img src="/media/blog/agentic-os/fr-erp-crm-diagram.svg?v=1" alt="Le système d'exploitation agentique, un grand cadre avec trois agents reliés. En dessous, quatre logiciels qui restent à leur place : CRM, ERP, Comptabilité et Agenda. Une flèche dans les deux sens relie le cadre à chacun." width="1000" height="560" loading="lazy" decoding="async" /></picture></a>
<figcaption>Vos logiciels restent où ils sont. Le système travaille avec eux tous.</figcaption>
</figure>

Vous [les connectez](/fr/connections/), et le système travaille entre eux. Il lit ce qu'il lui faut dans l'un, demande à une personne si nécessaire, et écrit le résultat dans l'autre. Deux chercheurs au Danemark font le même choix dans [leur modèle d'« Agentic Company OS »](https://arxiv.org/abs/2609.13334) : les systèmes existants gardent les données, et les agents travaillent au-dessus. Cela vous donne une bonne question à poser à n'importe quel fournisseur, et à nous. « Si j'éteins votre système demain, mes données sont-elles encore complètes ? » La réponse doit être oui.

Les agents des autres restent dehors aussi. A2A leur permet de parler aux vôtres, mais un protocole ne vous dit pas à qui faire confiance. Avant d'ouvrir cette porte, donnez donc à chaque partenaire sa propre clé, et choisissez ce qu'elle ouvre. Traitez ce qui entre comme une information, jamais comme un ordre, car un texte venu de l'extérieur peut contenir des instructions pour votre agent. Et si une réponse vous engage, placez une personne avant qu'elle parte.

## Comment nous commencerions à votre place

Choisissez un processus, faites-le marcher du début à la fin, et seulement ensuite, construisez le suivant.

<figure>
<a href="/media/blog/agentic-os/fr-grow-house.svg?v=1" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><picture><source media="(prefers-reduced-motion: reduce) and (max-width: 700px)" srcset="/media/blog/agentic-os/fr-grow-house-mobile.webp?v=1" width="480" height="856" /><source media="(prefers-reduced-motion: reduce)" srcset="/media/blog/agentic-os/fr-grow-house.webp?v=1" width="1040" height="476" /><source media="(max-width: 700px)" srcset="/media/blog/agentic-os/fr-grow-house-mobile.svg?v=1" width="480" height="856" /><img src="/media/blog/agentic-os/fr-grow-house.svg?v=1" alt="Une maison qui grandit en trois étapes. Une petite cabane aux fenêtres éclairées : Un processus. La même cabane avec une deuxième partie : Quelques autres. La même encore, avec un grand bâtiment en plus : Tout votre travail." width="1040" height="476" loading="lazy" decoding="async" /></picture></a>
<figcaption>Commencez par un processus qui marche, puis ajoutez-lui le suivant.</figcaption>
</figure>

Pour le premier, pensez à la dernière chose que vous avez copiée d'un logiciel à un autre cette semaine. C'est petit, et vous le connaissez bien. Avant de le construire, enlevez les étapes qui ne servent à rien. Un agent ne ferait que les exécuter plus vite.

Quatre choses doivent être là dès le premier jour : des accès limités, une personne qui décide, une trace de ce qui s'est passé, et un nom à côté de chaque agent. Elles sont difficiles à ajouter quand de vrais clients dépendent du résultat.

Agentivity est l'usine à IA où vous pouvez construire ce premier processus, puis les suivants. Certaines parties dépendent du plan, et [la documentation](/fr/docs/) dit lesquelles.
