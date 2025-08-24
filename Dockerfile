# Step 1: Ek saaf suthra dibba uthane ka jismein Node.js pehle se hai.
# 'alpine' wala version chota aur fast hota hai.
FROM node:18-alpine

# Step 2: Dibbe ke andar ek 'app' naam ka folder banane ka. Aage saara kaam idhar hi hoga.
WORKDIR /app

# Step 3: Pehle sirf registration paper (package.json) ko andar copy karne ka.
# Isse Docker thoda smart ban jaata hai, fast kaam karta hai.
COPY package*.json ./

# Step 4: Registration paper padh ke zaroori samaan (dependencies jaise express) install karne ka.
RUN npm install

# Step 5: Ab baaki ki poori dukan (tera app.js aur doosri files) ko copy karne ka.
COPY . .

# Step 6: Dibbe ke upar ek '3000' number ka sticker lagane ka (Port expose).
# Taaki bahar se customer is port pe order de sake.
EXPOSE 3000

# Step 7: Final command. Jaise hi koi dibba kholega, yeh command chala dena.
# Apni dukan khul jayegi.
CMD ["node", "app.js"]