# SpringAngularAppDemo

Mini-projet réalisé dans le cadre de l'apprentissage d'**Angular** (module Spring Boot / Angular – 2A GI).
L'application propose une page d'accueil et une page de gestion de produits, avec une navigation par routage et une interface stylisée avec **Bootstrap**.

## Sommaire

- [Technologies utilisées](#technologies-utilisées)
- [Fonctionnalités](#fonctionnalités)
- [Structure du projet](#structure-du-projet)
- [Captures d'écran](#captures-décran)
- [Détails de l'implémentation](#détails-de-limplémentation)
- [Installation et exécution](#installation-et-exécution)
- [Commandes utiles](#commandes-utiles)

## Technologies utilisées

| Technologie      | Version  | Rôle                                  |
| ---------------- | -------- | ------------------------------------- |
| Angular          | 22.2     | Framework front-end (composants standalone) |
| Angular Router   | 22.2     | Navigation entre les pages            |
| Bootstrap        | 5.3.8    | Mise en forme (boutons, tableau)      |
| Bootstrap Icons  | 1.13.2   | Icônes (sélection, suppression)       |
| TypeScript       | 6.0      | Langage                               |
| Vitest           | 5.0      | Tests unitaires                       |

## Fonctionnalités

- **Barre de navigation** avec deux boutons : `Home` et `Products`.
- **Page d'accueil** (`/home`) : message de bienvenue.
- **Page produits** (`/products`) :
  - affichage d'une liste de produits dans un tableau (ID, nom, prix, état de sélection) ;
  - icône indiquant si le produit est sélectionné (`bi-check-circle-fill`) ou non (`bi-circle`) ;
  - suppression d'un produit avec une **boîte de confirmation** (« Etes vous sure ? »).

## Structure du projet

```
src/
├── app/
│   ├── home/
│   │   ├── home.ts            # Composant Home
│   │   ├── home.html          # Template de la page d'accueil
│   │   └── home.css
│   ├── products/
│   │   ├── products.ts        # Composant Products (liste + suppression)
│   │   ├── products.html      # Tableau des produits
│   │   └── products.css
│   ├── services.ts            # Classe Services
│   ├── app.ts                 # Composant racine
│   ├── app.html               # Navigation + <router-outlet>
│   ├── app.routes.ts          # Définition des routes
│   └── app.config.ts          # Configuration (provideRouter)
├── styles.css                 # Import de Bootstrap et Bootstrap Icons
└── main.ts
```

## Captures d'écran

### Page d'accueil

![Page d'accueil](docs/screenshots/home.png)

### Liste des produits

![Liste des produits](docs/screenshots/products.png)

### Après la suppression d'un produit

Après un clic sur le bouton de suppression du produit **Phone** et la confirmation, celui-ci est retiré de la liste :

![Liste après suppression](docs/screenshots/products-after-delete.png)

## Détails de l'implémentation

### Routage — `app.routes.ts`

```ts
export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'products', component: Products }
];
```

### Navigation — `app.html`

```html
<div class="p-3">
  <button routerLink="/home" class="btn btn-primary">Home</button>
  <button routerLink="/products" class="ms-2 btn btn-primary">Products</button>
  <router-outlet></router-outlet>
</div>
```

Le composant racine importe `RouterOutlet` et `RouterLink`.

### Composant Products — `products.ts`

Les produits sont initialisés dans `ngOnInit()` puis supprimés via `deleteProduct()` après confirmation :

```ts
deleteProduct(product: Product): void {
  const validation = confirm('Etes vous sure ?');
  if (validation) {
    this.products = this.products.filter((p) => p.id !== product.id);
  }
}
```

Le template utilise la nouvelle syntaxe de contrôle de flux d'Angular (`@for` et `@if`) :

```html
@for (p of products; track p) {
  <tr>
    <td>{{p.id}}</td>
    <td>{{p.name}}</td>
    <td>{{p.price}}</td>
    <td>
      @if(p.selected) {
        <i class="bi bi-check-circle-fill"></i>
      } @else {
        <i class="bi bi-circle"></i>
      }
    </td>
    <td>
      <button class="btn btn-danger" (click)="deleteProduct(p)">
        <i class="bi bi-trash-fill"></i>
      </button>
    </td>
  </tr>
}
```

### Styles globaux — `styles.css`

```css
@import "bootstrap/dist/css/bootstrap.min.css";
@import "bootstrap-icons/font/bootstrap-icons.css";
```

## Installation et exécution

**Prérequis :** Node.js et npm.

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm start
```

Ouvrir ensuite [http://localhost:4200/home](http://localhost:4200/home) dans le navigateur.

## Commandes utiles

| Commande        | Description                                   |
| --------------- | --------------------------------------------- |
| `npm start`     | Lance le serveur de développement (`ng serve`) |
| `npm run build` | Compile le projet dans `dist/`                |
| `npm test`      | Exécute les tests unitaires avec Vitest       |
| `ng generate component <nom>` | Génère un nouveau composant     |
