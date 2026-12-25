---
title: "Comment 9 agents IA comparent des produits, et vous montrent pourquoi l'un d'eux gagne"
seoTitle: "Créer un assistant d'achat IA avec 9 agents IA"
description: "Neuf agents IA lisent deux magasins, comparent les produits et leur donnent une note. Suivez une recherche, et voyez comment vérifier leur choix."
pubDate: 2026-10-29
updated: 2026-12-25
author: "Agentivity Team"
tags: ["use-cases", "teams"]
thumb: "/media/blog/thumbs/fr-ai-agents-compare-products-shopping-lab.jpg"
image: "/media/blog/shopping-lab/fr-cover.png"
imageAlt: "Trois écrans de l'application Shopping Lab : les questions avant la recherche, les neuf agents au travail et le casque qu'ils choisissent."
template: "shopping-lab"
lang: fr
faq:
  - q: "L'IA peut-elle comparer des produits pour moi ?"
    a: "Oui, si elle peut lire les pages des magasins. Dans Shopping Lab, un agent IA lit chaque magasin, et les autres comparent ce qu'ils ont trouvé. L'équipe n'achète rien. Elle explique son choix, et c'est vous qui décidez."
  - q: "Pourquoi neuf agents IA plutôt qu'un seul ?"
    a: "Parce que le travail a plusieurs parties, avec des règles différentes. Un agent pose des questions, deux lisent des pages, un met les détails dans les mêmes unités, un autre obtient la note d'un programme. En cas d'erreur, vous voyez quelle étape corriger."
  - q: "Comment l'IA sait-elle que deux magasins vendent le même produit ?"
    a: "Un agent ne fait que cela. Il regarde d'abord le code du produit, puis le numéro du modèle, puis le nom. Une autre taille ou une autre version n'est pas le même produit. Vous voyez donc chaque produit une seule fois, avec la meilleure offre."
  - q: "Comment la note est-elle calculée ?"
    a: "C'est un petit programme qui la calcule, pas l'IA. Il utilise vos besoins, le prix, les avis, le nombre d'avis et la remise. Vos réponses décident du poids de chacun. Les mêmes faits donnent donc toujours la même note."
  - q: "Puis-je m'en servir pour comparer autre chose, comme des fournisseurs ?"
    a: "Oui. Les étapes restent les mêmes : demander ce qui compte, réunir les offres, les mettre dans les mêmes unités, les noter et expliquer le choix. Vous changez les instructions des agents et ce que la note prend en compte."
---

Des agents IA peuvent comparer des produits pour vous : ils lisent les magasins, les détails et les avis, puis vous disent lequel acheter. Mais pouvez-vous vous fier à ce choix ? Cet article suit neuf agents pendant une recherche, et montre comment ils l'expliquent.

Si vous voulez créer un assistant d'achat IA, voici l'idée en bref. Vous confiez chaque partie du travail à un agent différent. L'un comprend le besoin, deux lisent les magasins, un autre retrouve les produits identiques. Les suivants mettent les détails dans les mêmes unités, lisent les avis, obtiennent la note et écrivent la réponse.

Notre équipe s'appelle Shopping Lab. La première fois que nous en avons parlé, il fallait l'ouvrir dans notre Studio. Aujourd'hui, c'est aussi [une application pour votre téléphone](/apps/shopping-lab/) (en anglais). Vous écrivez ce que vous cherchez avec vos mots, et vous recevez un choix avec ses raisons.

Notre recherche sera simple : un casque silencieux à moins de 250 $. Dans les écrans ci-dessous, les magasins, les produits, les prix et les notes sont inventés pour la démonstration. La façon dont l'équipe travaille, elle, est la vraie.

## Ce que les agents IA vous demandent avant de chercher

Le premier agent ne vous demande que ce qui manque. Vous avez écrit « un casque silencieux à moins de 250 $ », donc il connaît déjà le produit et le budget. Il lui reste à savoir ce qui est indispensable pour vous. Une longue autonomie ? Un casque qui couvre les oreilles ? Deux appareils connectés en même temps ?

Il demande aussi ce qui compte le plus : le prix, les avis, une bonne remise, ou un produit qui répond bien à vos besoins. Retenez cette réponse, car elle changera le résultat.

Il vous montre ensuite un court résumé, et il attend. Aucun magasin n'est lu avant votre accord. Si le résumé est faux, vous le corrigez tout de suite, avant que l'équipe ne travaille sur le mauvais casque.

<figure>
<img src="/media/blog/shopping-lab/three-screens.jpg" alt="Trois écrans de téléphone, en anglais. Le premier agent demande le budget et les critères indispensables. Les agents travaillent l'un après l'autre. Le dernier donne le choix et sa raison." width="1600" height="900" loading="lazy" decoding="async" />
<figcaption>Les questions, le travail et la réponse. Démonstration en anglais, avec des magasins et des produits inventés.</figcaption>
</figure>

## Comment deux agents IA lisent les magasins sans inventer un prix

Chaque magasin a son agent, et cet agent ne peut noter que ce qu'il a vu sur la page. Il lit la liste sur la page de recherche du magasin, puis ouvre jusqu'à quatre produits qui pourraient vous convenir. Pour chacun, il note le prix, les avis, les détails et l'adresse de la page.

Que se passe-t-il quand la page n'indique pas l'autonomie ? L'agent laisse la case vide. C'est la règle à laquelle nous tenons le plus. Un modèle d'IA aime donner des réponses complètes, et une fausse autonomie ressemble exactement à une vraie. Les instructions le disent donc clairement : si la page ne le montre pas, il n'y a pas de valeur.

La même honnêteté vaut pour votre budget. Si rien ne coûte moins de 250 $, l'agent ne revient pas les mains vides. Il rapporte les produits les plus proches, avec la mention « au-dessus du budget ». Vous voyez ce qui existe, et vous décidez.

Il y a une limite, et vous devez la connaître. Une page de résultats et quatre produits ouverts, ce n'est pas tout le magasin. L'équipe vous donne le meilleur de ce qu'elle a lu, et elle ne peut pas promettre qu'il n'existe rien de mieux.

## Comment comparer deux produits qui ne sont pas décrits de la même façon

Pour comparer deux produits, il faut d'abord les décrire avec les mêmes mots et les mêmes unités. Un magasin écrit le poids en livres, l'autre en grammes. L'un donne le nom complet du produit, l'autre seulement son numéro.

Trois agents s'en chargent. Le premier retrouve les produits présents dans les deux magasins. Il regarde le code du produit, puis le numéro du modèle, et il ne mélange pas deux versions d'un même modèle. Vous voyez chaque produit une seule fois, avec la meilleure offre.

Le suivant met tous les détails dans les mêmes unités. S'il manque un détail, il écrit « inconnu ». Le dernier lit ce que disent les acheteurs, et garde ce qui revient souvent : « très léger », « l'étui est trop gros ».

À la fin, vous avez un tableau qui se lit en une minute. Et vous voyez où il a des trous.

<figure>
<img src="/media/blog/shopping-lab/compare-and-results.jpg" alt="Deux écrans de téléphone, en anglais. À gauche, trois casques côte à côte avec leur note, leur prix, leur autonomie, leur poids et leurs avis. À droite, le choix de l'équipe et les autres produits." width="1600" height="900" loading="lazy" decoding="async" />
<figcaption>Trois produits décrits avec les mêmes mots et les mêmes unités. Le vert marque la meilleure valeur de chaque ligne.</figcaption>
</figure>

## Pourquoi l'IA ne donne pas la note elle-même

Un modèle d'IA ne devrait pas donner la note, parce que demain il peut en donner une autre au même produit. Dans Shopping Lab, c'est un petit programme qui la calcule. Nous avons fait de même pour [une automatisation qui lit des CV](/fr/blog/ai-cv-screening/). Avec les mêmes faits et les mêmes priorités, le résultat est toujours le même.

Le programme regarde cinq choses : l'adéquation à vos besoins, le prix, les avis, le nombre d'avis et la remise. Vos réponses du début décident du poids de chacune. Si vous avez dit que le prix compte le plus, un produit moins cher remonte.

Le plus intéressant, ce sont les avis. Quel casque choisiriez-vous : 5 étoiles avec 3 avis, ou 4,6 étoiles avec 400 avis ?

| | Casque A | Casque B |
|---|---|---|
| Avis dans le magasin | 5,0 étoiles | 4,6 étoiles |
| Nombre d'avis | 3 | 400 |
| Avis retenu pour la note | 3,9 étoiles | 4,6 étoiles |

Trois acheteurs contents ne prouvent pas grand-chose. Quand il y a peu d'avis, le programme ramène donc le résultat vers la moyenne, et A descend à 3,9. Avec 400 avis, B garde ses 4,6.

Il y a d'autres règles de ce genre. Un produit auquel il manque l'une de vos conditions passe après tous ceux qui les remplissent, même s'il est très bon marché. Et si un magasin affiche une remise de 50 % ou plus, le rapport vous demande de vérifier qu'elle est vraie.

<figure>
<a href="/media/blog/shopping-lab/fr-how-the-score-is-made.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/media/blog/shopping-lab/fr-how-the-score-is-made.svg" alt="Les faits lus dans les magasins et ce qui compte pour vous entrent dans un petit programme, qui n'est pas un modèle d'IA. Il donne une note en cinq parties : besoins, prix, avis, nombre d'avis et remise." width="1200" height="675" loading="lazy" decoding="async" /></a>
<figcaption>Les agents trouvent les faits. Un programme calcule la note.</figcaption>
</figure>

## Ce que vous pouvez demander à l'IA après son rapport

Vous pouvez poser toutes vos questions sur le rapport, et l'équipe ne recommence pas tout. C'est le plus grand changement depuis la première version.

Avant, les neuf agents travaillaient à la chaîne, et tout s'arrêtait au rapport. Maintenant, chaque agent passe la conversation au suivant, et le dernier reste avec vous. Vous pouvez demander : « Pourquoi le casque blanc est-il deuxième ? » L'agent qui a écrit le rapport répond. Si votre question porte sur la note, il s'adresse à l'agent qui a fait le calcul. Celui-ci l'explique, sans rien changer.

C'est ainsi que marche un bon magasin. La personne qui vous a conseillé est encore là quand vous avez une dernière question. Cela s'appelle un passage de relais, et c'est l'une des [cinq façons dont les agents IA travaillent ensemble](/fr/blog/how-ai-agents-work-together/).

<figure>
<a href="/media/blog/shopping-lab/fr-path-of-a-search.svg" target="_blank" rel="noopener" title="Ouvrir le schéma en grand"><img src="/media/blog/shopping-lab/fr-path-of-a-search.svg" alt="La recherche passe de vous à neuf agents, l'un après l'autre, puis revient vers vous. Votre question suivante ne va qu'au Report Writer et au Scoring Analyst." width="1200" height="675" loading="lazy" decoding="async" /></a>
<figcaption>La recherche demande neuf agents. Votre question suivante n'en demande que deux.</figcaption>
</figure>

## Pourquoi neuf agents IA, et pas un seul assistant

Vous pouvez demander le meilleur casque à un seul assistant IA, et vous aurez une réponse en quelques secondes. Pour un petit achat, cela suffit souvent. Le problème arrive quand vous voulez savoir pourquoi.

Voici qui fait quoi :

| L'agent | Son seul travail |
|---|---|
| Needs Analyst | Demande ce qui manque, et obtient votre accord |
| Query Planner | Prépare la recherche pour chaque magasin |
| Deux Scouts | Lisent chacun un magasin |
| Product Matcher | Retrouve les produits identiques |
| Spec Normalizer | Met les détails dans les mêmes unités |
| Customer Reviews Analyst | Lit ce que disent les acheteurs |
| Scoring Analyst | Obtient la note du programme |
| Report Writer | Explique le choix, et vous répond |

C'est ce qu'on appelle [un système multi-agents](/fr/blog/what-is-a-multi-agent-system/), et chaque étape laisse quelque chose que vous pouvez regarder. Le prix vient avec l'adresse de sa page. La case vide indique « inconnu ». La note vient avec ses cinq parties. Si le résultat vous paraît étrange, vous retrouvez l'étape en cause, et dans le Studio vous ne corrigez que les instructions de cet agent.

Cela prend aussi plus de temps. Neuf agents font beaucoup d'appels au modèle d'IA, et les deux magasins sont lus l'un après l'autre. Gardez donc l'équipe pour un choix qui mérite quelques minutes.

## Comment utiliser Shopping Lab pour vos propres comparaisons

Vous pouvez prendre l'équipe entière et la modifier. [Le modèle prêt à l'emploi](https://synergi.agentivity.io/templates/shopping-lab) contient les neuf agents et les tableaux où ils écrivent leurs résultats. Le [code de l'application](https://github.com/agentivity-labs/awesome-ai-vibe-apps/tree/main/shopping_and_money/shopping_lab) est sur GitHub.

On commence en général par changer les magasins. Aujourd'hui, l'équipe en lit deux, aux États-Unis. Pour en ajouter un, vous copiez un agent et vous lui donnez la nouvelle adresse. Lisez d'abord les conditions du magasin, car tous ne l'acceptent pas.

Regardez ensuite ce que vous comparez d'autre au travail. Trois fournisseurs pour le même papier, cinq offres pour le ménage des bureaux, deux contrats d'assurance : les étapes sont les mêmes. Quelqu'un demande ce qui compte, lit les offres, les met dans les mêmes unités et explique le choix. C'est toujours une personne qui signe, et vous choisissez [où l'équipe doit s'arrêter et demander](/fr/blog/human-in-the-loop-ai/).

Prenez donc la dernière chose que vous avez dû comparer au travail, et notez les trois premières questions que vous avez posées. Ce sont les instructions de votre premier agent. Les autres peuvent attendre. Vous pouvez [construire ce premier agent sans code](/fr/blog/build-ai-agent-team-without-code/), ou [partir de notre équipe](/fr/start/).
