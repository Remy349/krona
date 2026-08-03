# Krona

Aplicación mobile de finanzas personales construida con Expo Router, NativeWind y TypeScript.

## Desarrollo

```bash
pnpm install
pnpm start
```

Escanea el código QR desde Expo Go o ejecuta `pnpm android` / `pnpm ios` con un emulador configurado.

## Verificaciones

```bash
pnpm exec tsc --noEmit
pnpm run lint
pnpm exec expo config --type public
```

La aplicación utiliza datos mock y estado local durante esta etapa. Prisma y la base de datos pertenecen exclusivamente al backend externo.
