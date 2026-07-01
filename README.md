# StudeGrant - מערכת מענקים לסטודנטים

## מבנה הפרויקט

```
student grant project/
├── client/            # React + Vite (פרונטאנד)
│   └── Dockerfile
├── server/            # Node.js + Express (בקאנד)
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## הרצה עם Docker (מומלץ)

### דרישות מוקדמות
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) מותקן ופועל

### הפעלה

פתחי טרמינל בתיקיית הפרויקט והריצי:

```bash
docker compose up --build
```

הפעם הראשונה תיקח כמה דקות. בפעמים הבאות:

```bash
docker compose up
```

### גישה לאפליקציה

| שירות    | כתובת                    |
|----------|--------------------------|
| פרונטאנד | http://localhost:5173     |
| בקאנד    | http://localhost:5000     |
| MongoDB  | mongodb://localhost:27017 |

### עצירה

```bash
docker compose down
```

לעצור **ולמחוק את כל הנתונים** (איפוס מסד הנתונים):

```bash
docker compose down -v
```

---

## הרצה ידנית (ללא Docker)

### דרישות
- Node.js 18+
- MongoDB פועל מקומית

### Server

```bash
cd server
npm install
npm start
```

### Client

```bash
cd client
npm install
npm run dev
```

הפרונטאנד יפתח על http://localhost:5173

---

## יצירת משתמש מנהל

```bash
# עם Docker:
docker exec -it studentgrant-server node scripts/makeAdmin.js <email>

# ללא Docker:
cd server && node scripts/makeAdmin.js <email>
```

---

## משתני סביבה

### Server (`server/.env`)
| משתנה      | ברירת מחדל                              | תיאור             |
|------------|------------------------------------------|-------------------|
| PORT       | 5000                                     | פורט השרת         |
| MONGO_URI  | mongodb://localhost:27017/studentGrants  | כתובת MongoDB     |
| JWT_SECRET | (חובה להחליף!)                           | מפתח הצפנה לטוקן |

> **חשוב:** לפני העלאה לפרודקשן החליפי את `JWT_SECRET` בערך אקראי ארוך.
