# 6-dars: NestJS + Sequelize

Products CRUD va Auth (register / login / profile, JWT).

## Ishga tushirish
```bash
npm install
# .env faylidagi DB sozlamalarini o'zingizniki bilan almashtiring
npm run start:dev
```

## Endpointlar
| Method | URL | Token |
|--------|-----|-------|
| POST | /auth/register | yo'q |
| POST | /auth/login | yo'q |
| GET | /auth/profile | kerak |
| GET | /products | yo'q |
| GET | /products/:id | yo'q |
| POST | /products | kerak |
| PATCH | /products/:id | kerak |
| DELETE | /products/:id | kerak |

Token: `Authorization: Bearer <access_token>`
