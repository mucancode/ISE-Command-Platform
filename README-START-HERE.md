# ISE COMMAND PLATFORM WEBSITE

The sovereign operating system for national security, governance, and growth across Africa.

---

## 🚀 QUICK START (For Non-Technical Users)

### **What You Need:**
1. A computer (Mac, Windows, or Linux)
2. Internet connection (for downloading files)
3. 15 minutes of time

### **Step 1: Install Node.js**

Node.js is the tool that runs this website on your computer.

**Mac Users:**
1. Go to https://nodejs.org
2. Download the "LTS" version (the green button)
3. Open the downloaded file and follow the installer
4. When done, open Terminal (search for "Terminal" in Spotlight)

**Windows Users:**
1. Go to https://nodejs.org
2. Download the "LTS" version (the green button)
3. Open the downloaded file and follow the installer
4. When done, open Command Prompt (search for "cmd" in Start Menu)

**How to check if it worked:**
Type this and press Enter:
```bash
node --version
```
You should see something like `v22.x.x`

---

### **Step 2: Extract the Website Files**

1. Find the `ISE-COMMAND-PLATFORM.zip` file you downloaded
2. Right-click it and choose "Extract All" (Windows) or double-click it (Mac)
3. You'll get a folder called `ISE-FINAL-WITH-ALL-ARTICLES`

---

### **Step 3: Open Terminal/Command Prompt in the Folder**

**Mac Users:**
1. Open Terminal
2. Type `cd ` (with a space after cd)
3. Drag the `ISE-FINAL-WITH-ALL-ARTICLES` folder into the Terminal window
4. Press Enter

**Windows Users:**
1. Open the `ISE-FINAL-WITH-ALL-ARTICLES` folder
2. Click in the address bar at the top
3. Type `cmd` and press Enter
4. A black window will open

---

### **Step 4: Install the Website**

In the Terminal/Command Prompt window, type:
```bash
npm install
```

Press Enter and wait. You'll see lots of text scrolling. This is normal! It's downloading everything the website needs. This takes 2-5 minutes.

---

### **Step 5: Run the Website**

When the installing is done, type:
```bash
npm run dev
```

Press Enter. You'll see:
```
Local: http://localhost:3000
```

---

### **Step 6: View the Website**

1. Open your web browser (Chrome, Safari, Firefox, etc.)
2. Go to: `http://localhost:3000`
3. **The website is now running!** 🎉

---

## 📂 WHAT'S INCLUDED

### **Pages:**
- **Homepage** (`/`) - Complete platform narrative
- **Platform** (`/platform`) - Architecture deep-dive
- **12 Pillar Pages** (`/pillars/police`, etc.)
  - Police Command (full example)
  - 11 others (placeholders - you can customize)
- **About** (`/about`) - Mission + Leadership
- **Contact** (`/contact`) - Qualification form
- **Media** (`/media`) - Articles grid

### **Components:**
- Header (ISE mark, navigation, gold contact button)
- Footer (tagline, gold accents, Nairobi location)
- 11 complete articles in `data/articles.ts`

---

## 🎨 DESIGN SPECIFICATIONS

### **Colors:**
- ISE Black: `#000000`
- ISE Gold: `#C9A84C`
- 12 Sector colors (from design doc)

### **Typography:**
- Roboto font
- Clean hierarchy
- Professional, not startup-y

### **Tone:**
- Simple English
- Hand-holding, educational
- "Offline-capable by design" not "works despite bad connectivity"

---

## 🛠️ CUSTOMIZATION

### **To Edit Content:**
1. Stop the website (press `Ctrl+C` in Terminal)
2. Open the project folder
3. Edit files in the `app` folder
4. Save your changes
5. Run `npm run dev` again

### **To Add Your Logo:**
- Replace `public/images/ISE_Sovereign_logo.jpg` with your logo
- Keep the same filename

### **To Customize Pillar Pages:**
- Edit files in `app/pillars/[name]/page.tsx`
- Use `app/pillars/police/page.tsx` as the template

---

## 🚀 DEPLOYMENT (Hosting Online)

### **Option 1: Vercel (Easiest)**
1. Go to https://vercel.com
2. Sign up with GitHub
3. Import this project
4. Deploy (takes 2 minutes)
5. Get a free URL: `your-site.vercel.app`

### **Option 2: Netlify**
1. Go to https://netlify.com
2. Drag and drop the folder
3. Get a free URL

---

## ❓ TROUBLESHOOTING

### **"Command not found" error:**
- You need to install Node.js (see Step 1)

### **"Port 3000 already in use":**
- Something else is using port 3000
- Try: `npm run dev -- -p 3001`
- Then go to `http://localhost:3001`

### **Website looks broken:**
- Make sure you ran `npm install`
- Try refreshing the page

### **"Module not found" error:**
- Delete the `node_modules` folder
- Run `npm install` again

---

## 📞 SUPPORT

If you get stuck:
1. Check the error message carefully
2. Google the error message
3. Ask ChatGPT or Claude: "I got this error: [paste error]"

---

## 🎯 PROJECT STRUCTURE

```
ISE-FINAL-WITH-ALL-ARTICLES/
├── app/                    # All pages
│   ├── page.tsx           # Homepage
│   ├── platform/          # Platform page
│   ├── pillars/           # 12 pillar pages
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   └── media/             # Media page
├── components/            # Reusable components
│   └── layout/           # Header, Footer
├── data/                 # Articles data
├── public/               # Images, logo
└── package.json          # Project dependencies
```

---

## ✅ CHECKLIST

- [ ] Node.js installed
- [ ] Files extracted
- [ ] `npm install` completed
- [ ] `npm run dev` running
- [ ] Website opens at localhost:3000
- [ ] All pages work
- [ ] Logo displays
- [ ] Ready to deploy!

---

**Built with Next.js, React, and Tailwind CSS**
**© 2026 Intelligent Enterprise Solutions**

*Securing. Governing. Growing.*
