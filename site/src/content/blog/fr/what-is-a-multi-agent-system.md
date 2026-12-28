---
title: "Qu'est-ce qu'un système multi-agents ? Le guide simple, avec des exemples"
seoTitle: "Système multi-agents : définition simple et exemples"
description: "Un système multi-agents est une équipe d'agents IA : chacun a un métier, ses outils et ses limites. Définition, exemples réels, et quand un seul agent suffit."
pubDate: 2026-06-01
updated: 2026-12-25
author: "Agentivity Team"
tags: ["basics", "teams"]
thumb: "/media/blog/thumbs/fr-what-is-a-multi-agent-system.jpg"
image: "/media/blog/multi-agent/fr-cover.png"
imageAlt: "Couverture avec le titre « Qu'est-ce qu'un système multi-agents ? » et deux cartes d'équipe du Studio en 3D : une demande partagée entre trois agents, réunie en un seul rapport."
lang: fr
faq:
  - q: "Quelle est la différence entre un agent IA et un système multi-agents ?"
    a: "Un agent IA est un membre : un modèle d'IA avec un rôle, des instructions, des outils et un objectif. Un système multi-agents est une équipe de tels agents autour d'un même travail. Chaque agent garde son métier, ses outils et ses accès, et une façon de travailler décide comment ils collaborent."
  - q: "Quels sont des exemples de systèmes multi-agents ?"
    a: "Un service client où un premier agent lit chaque message et le passe à la facturation, à la livraison ou au support technique. Une relecture de contrat où trois agents lisent le même contrat sous l'angle juridique, des coûts et des risques. Un organisateur de voyages où un manager confie les vols, les hôtels et le budget à des spécialistes différents."
  - q: "Quand un seul agent suffit-il ?"
    a: "Quand vous pouvez dire sa mission en une phrase, et qu'il lui faut un seul jeu d'outils et un seul niveau d'accès. Commencez par un agent. Construisez une équipe quand le travail réunit plusieurs rôles qui ne doivent pas partager les mêmes outils ni les mêmes autorisations."
  - q: "Un système multi-agents, est-ce la même chose que l'IA agentique ?"
    a: "Non. L'IA agentique est l'idée générale d'une IA qui agit pour atteindre un objectif, au lieu de seulement répondre. Un système multi-agents est une manière de la construire : plusieurs agents aux rôles différents, organisés en équipe."
  - q: "Faut-il du code pour un système multi-agents ?"
    a: "Pas dans Agentivity. Vous créez l'équipe dans le Studio, vous choisissez dans une liste la façon dont ses membres travaillent ensemble, puis vous ajoutez les membres. Vous pouvez aussi décrire le travail avec vos mots et laisser l'Assistant préparer l'équipe."
---

Vous avez sans doute déjà travaillé avec un agent IA. Vous lui avez donné un rôle et quelques outils, et il a fait une tâche pour vous. Maintenant, vous lisez « système multi-agents » sur toutes les pages produit, et vous vous demandez si c'est une chose nouvelle ou seulement un mot nouveau.

L'idée est simple. Un **système multi-agents** est un groupe d'agents IA qui se partagent un même travail. Chaque agent a un seul rôle, ses propres outils et seulement les accès dont il a besoin, et une façon de travailler décide comment ils collaborent. Dit simplement : c'est une équipe, organisée comme les personnes d'une entreprise. Quand vous avez plusieurs équipes, un [système d'exploitation agentique](/fr/blog/what-is-an-agentic-operating-system/) les relie.

Ce guide montre de quoi sont faits les membres d'une telle équipe, donne trois exemples réels, et vous aide à voir quand il vous faut une équipe et quand un seul agent suffit.

## Qu'est-ce qu'un agent IA ?

[L'agent IA](/fr/academy/what-is-an-ai-agent/) est la brique de base. C'est un modèle d'IA à qui l'on a confié un métier : un rôle écrit avec des mots simples, des instructions, des outils qu'il peut utiliser, parfois des connaissances comme votre grille de tarifs, et un objectif.

C'est ce qui le distingue d'un chatbot. Un chatbot répond à votre question et vous laisse le travail. Un agent travaille jusqu'au résultat. Un [agent chargé des factures fournisseurs](/fr/blog/ai-invoice-processing-one-agent/) n'explique pas comment vérifier une facture : il lit les factures, vérifie les chiffres et donne les totaux. Nous comparons les deux, et les autres options, dans [chatbot, agent, équipe ou automatisation](/fr/blog/chatbot-agent-team-or-workflow/).

Un seul agent peut aller loin. Avec des instructions claires et les bons outils, il mène seul un travail long et difficile.

## Ce qui en fait un système multi-agents

<figure>
<img src="/media/blog/multi-agent/fr-one-vs-team.svg" alt="Un agent ou une équipe : à gauche, un seul agent avec tous les outils, tous les documents et tous les accès ; à droite, un chercheur, un payeur et un vérificateur, chacun avec ses outils, ses connaissances et ses accès." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Placez plusieurs agents sur un même travail, et donnez à chacun un métier différent. Voilà un système multi-agents. Quatre choses définissent chaque membre.

**Un rôle.** Un métier, dit en une phrase : « lire le contrat sous l'angle juridique », « préparer le paiement », « vérifier chaque chiffre ».

**Ses outils.** Le chercheur peut chercher sur le web. Le rédacteur a votre modèle de document. Ils ne partagent pas une longue liste d'outils.

**Ses connaissances.** L'agent juridique a vos clauses types. L'agent finance a le tableau de budget.

**Ses autorisations.** C'est la partie qu'on oublie. L'agent qui prépare un paiement est le seul à pouvoir toucher à l'outil de paiement. L'agent qui vérifie ne peut que lire. Aucun membre n'a plus d'accès que son métier n'en demande.

Une entreprise fonctionne de la même manière. Le comptable peut ouvrir le compte en banque. Le commercial ne le peut pas, et n'en a pas besoin. Personne ne s'en étonne : chacun connaît bien un métier et a accès à ce que ce métier demande.

Les agents d'une équipe ne sont donc pas des copies les uns des autres, et ils ne répondent pas à la même question. Ce sont des membres différents, et chacun peut mener un travail long et sérieux sur sa partie. Ensemble, ils ont un seul but : le travail terminé.

## Des exemples de systèmes multi-agents

Trois équipes, de la plus simple à la plus complète.

### Un service client

<figure>
<img src="/media/blog/five-ways/fr-handoff.svg" alt="Un service client en système multi-agents : un agent d'accueil passe chaque message à la facturation, à la livraison ou au support technique." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Un message arrive d'un client. Il peut concerner une facture, une livraison ou une panne. Un premier agent le lit et le passe au bon collègue. L'agent facturation peut lire les factures, et il est le seul. L'agent livraison peut lire les commandes. L'agent technique a les guides du produit.

Chaque demande est traitée par le membre qui a les bonnes connaissances et les bons accès, et les factures du client ne sont pas ouvertes à toute l'équipe.

### La relecture d'un contrat

<figure>
<img src="/media/blog/five-ways/fr-concurrent.svg" alt="La relecture d'un contrat en système multi-agents : trois agents lisent le même contrat sous l'angle juridique, des coûts et des risques, et un seul rapport en sort." width="1200" height="675" loading="lazy" decoding="async" />
</figure>

Vous avez un contrat à signer. Un agent le lit sous l'angle juridique, avec vos clauses types. Un deuxième compare les coûts à votre tableau de budget. Un troisième cherche les risques. Ils travaillent en même temps, et vous recevez un seul rapport. Trois lectures différentes du même document, chacune faite par un spécialiste.

### Un voyage, préparé par un manager et ses spécialistes

Celui-ci est une vraie application. Dans [Trip Agency](/apps/trip-agency/) (en anglais), un conseiller en voyages décrit le voyage en quelques lignes. Un agent manager lit la demande, ne pose que les questions qui manquent, et confie chaque partie à un spécialiste : vols, hôtels, tables de restaurant, documents, budget, paiement. Il y a douze spécialistes, et chacun a ses outils. Quand le client change une chose, le manager ne remet au travail que les spécialistes concernés. Les autres gardent leur résultat.

<figure>
<video controls muted loop playsinline preload="none" poster="/media/apps/trip-agency/trip-agency-poster.webp" width="1280" height="720">
<source src="/media/apps/trip-agency/trip-agency.mp4" type="video/mp4" />
</video>
<figcaption>Trip Agency : le manager confie le travail à ses spécialistes, et les propositions reviennent. Filmé dans l'application. Les vols, les hôtels et les prix sont inventés pour la démonstration.</figcaption>
</figure>

L'équipe ne réserve jamais seule. Elle propose, et le conseiller choisit avec son client.

## Comment les agents travaillent ensemble

Ces trois exemples ne sont pas organisés de la même manière. Dans le service client, une demande passe au bon spécialiste. Dans la relecture du contrat, tout le monde travaille en même temps. Dans le voyage, un manager décide qui travaille ensuite.

Ce sont des façons d'orchestrer une équipe, et il en existe cinq. Vous en choisissez une à la création de l'équipe, et vous pouvez en changer plus tard. Nous expliquons chacune, avec une équipe au travail, dans [les 5 façons d'orchestrer des agents IA](/fr/blog/how-ai-agents-work-together/).

## Un seul agent ou un système multi-agents ?

Partez du travail, pas de la technologie.

| | Un agent | Un système multi-agents |
|---|---|---|
| Le travail | Une mission qui se dit en une phrase | Plusieurs rôles autour d'un même travail |
| Outils et connaissances | Une courte liste | Chaque membre a les siens |
| Accès | Un seul niveau pour tout | Chaque membre a seulement ce que son métier demande |
| Vérification | Vous vérifiez le résultat | Un membre peut en vérifier un autre, et une personne valide |
| Quand un résultat est faux | Vous relisez un seul jeu d'instructions | Vous voyez quel membre l'a produit |
| À construire | Rapide | Plus de choses à préparer et à tester |

Une équipe n'est pas meilleure qu'un agent. C'est la bonne forme quand le travail réunit plusieurs rôles. Si vous confieriez ce travail à une seule personne, construisez un agent. Si vous le confieriez à un petit service, où les personnes ont des métiers et des accès différents, construisez une équipe. Nous détaillons les raisons dans [pourquoi utiliser une équipe d'agents IA](/fr/blog/ai-agent-team/).

## Les limites, dites honnêtement

Une équipe demande plus de travail à construire. Chaque membre a besoin d'un brief clair, et un rôle flou donne un travail flou, exactement comme avec un nouveau collègue. Une équipe se teste aussi dans son ensemble : vous la lancez sur des cas réels et vous lisez ce que chaque membre a reçu et ce qu'il a produit.

Et une équipe ne décide pas à votre place. Les agents préparent. Les décisions qui reviennent à une personne restent à une personne : approuver un refus, choisir entre deux options, confirmer un paiement. Vous décidez où le travail s'arrête et demande. Nous en parlons dans [là où une personne valide](/fr/blog/human-in-the-loop-ai/).

## Faut-il un framework ou du code ?

Beaucoup de guides sur les systèmes multi-agents sont écrits pour des développeurs, et ils commencent par un framework. Vous n'en avez pas besoin pour construire une équipe.

Dans le Studio d'Agentivity, vous créez l'équipe, vous choisissez dans une liste la façon dont ses membres travaillent ensemble, puis vous ajoutez les membres. Chacun garde ses instructions, ses outils, ses connaissances et ses autorisations. Vous pouvez aussi décrire le travail avec vos mots : l'Assistant prépare l'équipe, vous la vérifiez, vous l'enregistrez.

## Commencez par un agent

Prenez le travail que vous connaissez le mieux et construisez un agent pour lui. Regardez-le travailler. Le jour où vous voulez lui donner un outil qu'il ne devrait pas avoir pour le reste de son métier, ou une règle qui appartient à un autre rôle, vous avez trouvé votre deuxième membre.

Un agent, puis une équipe, puis, pas à pas, toute une entreprise IA. Découvrez [les équipes IA dans Agentivity](/fr/teams/).
