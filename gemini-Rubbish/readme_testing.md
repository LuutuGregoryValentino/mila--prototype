# Local Testing Guide for MILA Prototype

You don't need to spin up the full Django/Next.js stack for this visual demo. You can serve it directly from your terminal using Python's built-in server.

1. Open your KDE Plasma terminal (Konsole/Alacritty).
2. Navigate to your project directory:
   `cd /home/snowchildwolf/path/to/mila-prototype`
3. Start the local Python HTTP server:
   `python -m http.server 8000`
4. Open your web browser and go to:
   `http://localhost:8000`

To test the mobile view, press `F12` in your browser (Firefox/Chrome), toggle the "Responsive Design Mode" (mobile device icon), and set the dimensions to a standard phone screen.