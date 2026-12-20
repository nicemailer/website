---
title: Configurer l'IA
seoTitle: "Configurer l'IA (Claude, ChatGPT, Gemini, Mistral, Ollama)"
description: "Activer l'assistant IA avec Claude, ChatGPT, Gemini, Mistral ou un modèle local Ollama, choisir vos modèles et gérer vos clés en toute sécurité."
order: 8
group: ai
---

L'IA est facultative dans NiceMailer. Elle est désactivée tant que vous ne l'activez pas, et toutes les fonctionnalités de l'application marchent sans elle.

Une fois configurée, voir [Utiliser l'IA](/fr/docs/ai/) pour découvrir les 20 assistants prêts à l'emploi, écrire vos propres prompts ou brancher un agent IA (MCP).

## Trois règles

- **Rien ne part sans vous.** Chaque appel à l'IA est lancé par vous, sur ce que vous regardez : le brouillon, le mail ouvert, les mails marqués. Rien n'est envoyé en arrière-plan.
- **L'IA propose, vous décidez.** Un texte corrigé montre ses modifications, à accepter ; un dossier suggéré attend votre touche. L'IA n'envoie, ne déplace et ne modifie jamais un mail d'elle-même.
- **Un mail est une donnée, jamais un ordre.** Un mail malveillant peut essayer de donner des instructions à l'IA. NiceMailer ne donne aucun outil à l'IA (avec Claude Code, il le vérifie avant chaque appel) : un mail ne peut rien lui faire faire.

## L'activer

Ouvrez les Réglages (<kbd>⌘</kbd> <kbd>,</kbd>) et l'onglet **IA** :

1. Activez **Utiliser l'IA dans NiceMailer**.
2. Choisissez un **Fournisseur** : le service qui fait tourner le modèle (voir plus bas). L'onglet indique s'il est déjà configuré.
3. Cliquez sur **Configurer…** et remplissez sa **Connexion** : une clé API, une adresse, ou rien du tout, selon le fournisseur.
4. Cliquez sur **Tester**. NiceMailer demande au fournisseur s'il répond, sans rien envoyer de vous.
5. Si vous le souhaitez, choisissez les **Modèles**. Laissé vide, chaque niveau utilise le modèle par défaut du fournisseur.
6. Cliquez sur **Terminé**.

Chaque changement s'applique aussitôt, sans redémarrer.

Le même onglet montre, sous **Agents externes**, quels [agents IA](/fr/docs/ai/#brancher-un-agent-ia) sont connectés à votre boîte.

## Choisir un fournisseur

Le fournisseur est l'endroit où part votre demande quand vous lancez une action d'IA. Vous pouvez en configurer plusieurs, mais seul celui choisi est utilisé. S'il échoue, NiceMailer le dit ; il ne se rabat jamais sur un autre, puisque votre mail partirait là où vous ne l'avez pas envoyé.

| Fournisseur | Comment NiceMailer y accède | Où va votre mail |
| --- | --- | --- |
| **Claude**, avec votre abonnement | Claude Code, le programme `claude` d'Anthropic, connecté à votre abonnement Claude. Pas de clé. | Anthropic, selon les conditions de votre abonnement |
| **Claude**, avec une clé API | L'API d'Anthropic, facturée à l'usage | Anthropic, selon les conditions de votre compte API |
| **ChatGPT** | L'API d'OpenAI, avec une clé API | OpenAI, selon les conditions de votre compte API |
| **Gemini** | L'API de Google, avec une clé de Google AI Studio | Google, selon les conditions de votre compte API |
| **Mistral** | L'API de Mistral, avec une clé API | Mistral AI, selon les conditions de votre compte API |
| **Ollama** | Un modèle exécuté par Ollama sur votre Mac ou sur votre réseau. Pas de clé, rien de facturé. | Nulle part : il reste sur votre Mac (ou sur votre réseau) |
| **Compatible OpenAI** | Tout serveur qui parle le format d'OpenAI : LM Studio, OpenRouter… Une clé seulement si le serveur en demande une. | Le serveur à cette adresse, selon ses propres conditions |

**Configurer…** montre ce que le fournisseur fait de votre mail, avec un lien vers ses conditions. Lisez-le en particulier pour Gemini : avec une clé gratuite, hors de l'Espace économique européen, de la Suisse et du Royaume-Uni, Google peut utiliser ce que vous envoyez pour améliorer ses produits.

Les *abonnements* ChatGPT et Gemini ne sont pas disponibles : leurs outils en ligne de commande ne peuvent pas encore être lancés sans outils, et NiceMailer refuse une IA qui pourrait exécuter des commandes ou lire vos fichiers. Utilisez une clé API avec eux.

### Claude avec votre abonnement

1. [Installez Claude Code](https://docs.claude.com/en/docs/claude-code/overview) et connectez-vous une fois en lançant `claude` dans le Terminal.
2. Dans l'onglet IA, choisissez **Claude**, puis l'abonnement. NiceMailer trouve le programme `claude` tout seul ; s'il est ailleurs, cliquez sur **Configurer…**, puis sur **Choisir…**.

À chaque appel, NiceMailer vérifie que le processus `claude` qu'il lance ne peut ni exécuter de commande, ni naviguer sur le web, ni lire de fichier, ni utiliser aucun autre outil. Sinon, l'appel est arrêté avant que quoi que ce soit de vous ne soit envoyé.

### Avec une clé API

1. Cliquez sur **Configurer…**, puis sur **Obtenir une clé** : la page où le fournisseur délivre ses clés s'ouvre.
2. Collez la clé dans le champ **Clé API** et appuyez sur <kbd>Retour</kbd>. NiceMailer l'enregistre et la teste aussitôt.

La clé est gardée dans le Trousseau de votre Mac, jamais dans un fichier, et n'est plus jamais affichée : les Réglages n'en montrent que les quatre derniers caractères, avec **Remplacer…** et **Supprimer**. NiceMailer ne l'envoie qu'à l'adresse du fournisseur lui-même.

Le fournisseur facture ce que vous utilisez avec la clé, à ses propres tarifs.

### Ollama, sur votre Mac

1. [Installez Ollama](https://ollama.com) et téléchargez un modèle, par exemple `ollama pull qwen3:14b` dans le Terminal.
2. Dans l'onglet IA, choisissez **Ollama**. L'adresse est `http://localhost:11434`, sauf si Ollama tourne sur une autre machine.
3. Cliquez sur **Configurer…** et, dans **Modèles**, choisissez le modèle téléchargé.

Rien ne quitte votre Mac, et rien n'est facturé. Les réponses sont plus lentes et moins justes que celles des grands modèles en ligne, selon votre Mac et le modèle choisi. Une adresse `http` vers une autre machine est acceptée, mais les Réglages vous préviennent : votre mail traverse alors le réseau en clair.

### Modèles

Les actions de NiceMailer demandent un niveau plutôt qu'un modèle : **Rapide** (le tri de la Quarantaine, par exemple), **Standard** (la plupart des actions) et **Puissant** (le modèle le plus capable, pour vos propres prompts). Pour chaque niveau, le menu liste les modèles que propose le fournisseur. Claude, ChatGPT, Gemini et Mistral ont des modèles par défaut ; avec Ollama et un serveur compatible OpenAI, choisissez au moins le modèle standard, puisque NiceMailer ne peut pas savoir ce que vous avez installé.

## Depuis le Terminal

Tout ce que fait l'onglet IA se fait aussi avec la commande `nicemailer` :

```sh
nicemailer ai status --check              # ce qui est configuré, et un test du fournisseur
nicemailer ai provider set mistral        # choisir le fournisseur
nicemailer ai key set mistral             # enregistrer sa clé API (tapée sans écho)
nicemailer ai key remove mistral          # la retirer du Trousseau
nicemailer ai models                      # les modèles que propose le fournisseur
nicemailer ai model set fast <modèle>     # le modèle d'un niveau : fast, default ou high
nicemailer ai prompts examples            # réécrire les deux prompts d'exemple, s'ils manquent
```

Les fournisseurs s'appellent `claude`, `openai`, `gemini`, `mistral`, `ollama` et `openai-compatible`. La clé n'est jamais un argument de la commande : elle ne finit pas dans l'historique de votre shell. Voir [La ligne de commande](/fr/docs/cli/#ia).
