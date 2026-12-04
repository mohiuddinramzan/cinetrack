# Termux Setup
1. Install Termux from a trusted source and run `pkg update && pkg upgrade`.
2. Install Node.js and unzip: `pkg install nodejs-lts unzip`.
3. Extract the ZIP: `mkdir -p ~/projects && unzip /sdcard/Download/CineTrack-v1.0.0.zip -d ~/projects`.
4. `cd ~/projects/cinetrack && npm install`.
5. Verify: `npm test && npm run build`.
6. Start: `npm run dev`; open the localhost URL shown by Vite in Chrome.
Do not extract a future phase ZIP over this folder. Use Git commits or a separate review folder.
