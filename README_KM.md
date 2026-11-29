# PHEARUN VIDEO DOWNLOADER V3.0

## អ្វីដែលមានក្នុង Package
- `public/index.html` — Website សម្រាប់ TikTok/Facebook
- `server.js` — Node.js Backend API
- `render.yaml` — ការកំណត់ Deploy លើ Render
- `package.json` — Dependencies និង Start command

## ចំណាំសំខាន់
នេះជាគម្រោង Full-stack ដែលមាន Backend រួច ប៉ុន្តែមិនមានកម្មវិធីទាញយក/Provider ភ្ជាប់មកជាមួយទេ។ ដើម្បីទាញយក Link TikTok/Facebook បានពិតប្រាកដ ត្រូវមាន Provider/API ដែលមានសិទ្ធិ និងគាំទ្រ Platform ទាំងនោះ។ កុំប្រើវាដើម្បីរំលងការការពារ ឬទាញយកមាតិកាដែលគ្មានសិទ្ធិ។

Backend រំពឹងថា Provider ទទួល:
```json
{ "url": "https://...", "platform": "tiktok" }
```
ដោយប្រើ HTTP POST និង Authorization: Bearer YOUR_KEY ហើយឆ្លើយតប:
```json
{ "downloadUrl": "https://..." }
```
`downloadUrl` ត្រូវជា HTTPS។ កំណត់ `PROVIDER_API_URL` និង `PROVIDER_API_KEY` ជា Environment Variables នៅលើ Server។ កុំដាក់ API key ក្នុង HTML។

## Deploy ដោយ Render Free
1. បង្កើត/ចូលគណនី Render: https://render.com/
2. បង្កើត GitHub account ប្រសិនបើមិនទាន់មាន: https://github.com/
3. បង្កើត Repository ថ្មីនៅ GitHub ហើយ Upload ឯកសារទាំងអស់ក្នុង Folder នេះ (រក្សា `public/index.html` នៅក្នុង `public/`)។
4. នៅ Render ចុច **New → Web Service** ហើយ Connect GitHub Repository។
5. Render អាចអាន `render.yaml` ឬបញ្ចូលដោយដៃ:
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Plan: Free
6. នៅ Environment Variables បញ្ចូល `PROVIDER_API_URL` និង `PROVIDER_API_KEY` ពី Provider ដែលបានជ្រើសរើស។
7. ចុច Deploy។ ពេល Deploy ជោគជ័យ Render ផ្ដល់ URL `https://...onrender.com` សម្រាប់បើក Website។

## ការកំណត់ Free Hosting
Render Free Web Service អាច Sleep បន្ទាប់ពីគ្មាន Traffic 15 នាទី ហើយ Request ដំបូងអាចចំណាយប្រហែល 1 នាទីដើម្បី Wake។ Filesystem របស់ Free Service មិនអចិន្ត្រៃយ៍ទេ។ គម្រោងនេះបញ្ជូន download URL ទៅ Browser មិនរក្សាទុកវីដេអូនៅលើ Server។

## ដំណើរការក្នុងកុំព្យូទ័រ (សាកល្បង)
ត្រូវមាន Node.js។ នៅក្នុង Folder គម្រោង រត់:
```bash
npm install
npm start
```
បើក `http://localhost:10000`
