https://angular.dev/reference/migrations

# directive

ng generate @angular/core:control-flow

# standalone

ng generate @angular/core:standalone

# produto.routes.ts

```typescript
export default [
  { path: "", component: ListagemComponent },
  { path: "novo", component: CriarComponent },
  { path: "editar/:id", component: EditarComponent },
  { path: "detalhe/:id", component: DetalheComponent },
] as Routes;
```

# app.routes.ts

```typescript
export const appRoutes: Routes = [
  {
    path: "produtos",
    loadChildren: () => import("./produto/produto.routes"),
  },
  {
    path: "",
    redirectTo: "produtos",
    pathMatch: "full",
  },
  {
    path: "**",
    redirectTo: "produtos",
  },
];
```

# app.config

```typescript
export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient(), provideRouter(appRoutes, withPreloading(PreloadAllModules), withInMemoryScrolling({ scrollPositionRestoration: "enabled" }))],
};
```

# app.component

```typescript
@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  imports: [RouterOutlet],
})
export class AppComponent {
  protected readonly title = signal("produto-app");
}
```

# main.ts

```typescript
bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));
```
