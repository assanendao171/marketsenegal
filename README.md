# AgroMarket Sénégal — Site Vitrine

> **« Du producteur au consommateur, sans frontières. »**

Site vitrine institutionnel et agricole pour **AgroMarket Sénégal**, conçu avec **React.js**, **TypeScript**, **Vite**, **Tailwind CSS** et **Lucide React**.

## Installation et lancement

```bash
npm install
npm run dev
```

Pour générer la version de production :

```bash
npm run build
```

## Configuration des coordonnées et du formulaire

Toutes les informations de contact (téléphone, e-mail, numéro WhatsApp, localisation, horaires d'ouverture et endpoint optionnel du formulaire) sont centralisées dans [`src/data/siteConfig.ts`](src/data/siteConfig.ts).

Par défaut, aucun backend n'est raccordé (`contactFormEndpoint: ''`). Le formulaire valide les champs et informe de manière transparente l'utilisateur tout en proposant l'envoi direct par WhatsApp ou messagerie locale.
