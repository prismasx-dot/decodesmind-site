# Client Handover Guide: Decodesmind Landing Page

## ✅ Project Status: COMPLETED
The website is fully functional, responsive, and integrated with email automation.

---

## 🚀 Before You Deliver (Checklist)

### 1. Facebook Pixel ID (Important!)
Currently, the code has a **placeholder** for tracking.
*   **Action:** Ask your client for their **Facebook Pixel ID**.
*   **Where to change:**
    *   Open `index.html` (Line ~28) -> Replace `'YOUR_PIXEL_ID_HERE'` with the actual ID.
    *   Open `booking.html` (Line ~28) -> Do the same.
*   *If the client doesn't have one yet, you can leave it as is, but tell them to add it later.*

### 2. Email Verification (Important!)
The system uses **YOUR** EmailJS account (`prismasx@gmail.com`).
*   **If you want the leads to go to YOUR CLIENT'S email:**
    *   You need to change the email in the **EmailJS Dashboard** -> **Email Services** -> **Edit**.
    *   **OR:** Better approach -> Keep it on your account for now as a "Maintenance Service" (Technical Support).
    *   **Quota Warning:** Free account allows **200 emails/month**. If they expect high volume, tell them they might need a paid plan later.

### 3. Hosting (How to make it live)
To show this to your client, you need a live link.
*   **Recommended (Free & Fast):** use **Netlify** or **Vercel**.
    1.  Drag and drop the `decodesmind_landing` folder.
    2.  It will give you a link like `decodesmind-site.netlify.app`.
    3.  Send this link to your client.

---

## 📂 Deliverable Files
When sending the zip file, ensure these files are included:
*   `index.html` (Home Page)
*   `booking.html` (Booking Form)
*   `style.css` (Design)
*   `script.js` (Logic & Email System)
*   `assets/` (If any images/icons were used)

---

## 💬 Support Script (What to tell your client)
*"Here is your premium high-converting landing page. It features:*
1.  *Cinematic Gold/Dark Theme.*
2.  *Smart Booking System (No typing needed).*
3.  *Instant Auto-Reply to your customers.*
4.  *Admin Notifications directly to your inbox.*
5.  *Mobile Optimized Design."*

---

**Good luck with the delivery! 💼**
