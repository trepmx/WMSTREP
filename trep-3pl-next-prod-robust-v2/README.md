
# Trep 3PL — Producción (Next.js + JWT + API Routes)
## Incluye
- App Router (Next 14) + Tailwind
- JWT con cookie httpOnly (login/logout)
- Rutas protegidas por rol (middleware)
- API Routes: summary, orders (GET/PATCH), inventory (GET/PUT), verification (POST), audit (GET), health (GET)
- Repositorio en memoria (cámbialo por DB cuando gustes)
- Páginas por rol: /admin, /worker, /client
- Admin: /admin/orders y /admin/inventory
- Herramienta CSV: /tools/verification
- Demo de datos: /demo

## Uso
1) npm i
2) cp .env.example .env.local   # ajusta JWT_SECRET
3) npm run dev

Usuarios demo: 
- Admin: admin / admin123
- Worker: bob / password123
- Client: charlie / password123
