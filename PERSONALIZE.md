# Personalize PROJECT BIRTHDAY.exe

This website is a birthday surprise **from you, Roll No. 20, to your college best friend Kavya (she/her), Roll No. 19**. Kavya receives and opens the surprise; she is not being asked to create her own birthday website. The wording is sincere, warm, and friendship-focused.

## Kavya’s portrait and birthday letter
Open **src/birthday.config.ts** to edit:
- `recipient`: already set to `Kavya`.
- `openingLine`: the short line connecting Roll No. 19 and Roll No. 20.
- `message`: the complete birthday letter to Kavya. Paragraphs are separated by a blank line. The phrases “I'll always be your well-wisher” and “I'm going to miss you” receive special visual emphasis automatically.
- `signOff`: already set to `Your Roll No. 20`.

Text is rendered safely, not as HTML. Keep the letter’s meaning and friendship-focused tone when editing.

## Add Kavya’s real photo for everyone
No portrait is included, and no generated or stock substitute is used. Until you add one, the page shows a clearly labelled **KAVYA’S PORTRAIT** slot.

1. Choose a portrait-oriented JPG, PNG, or WebP photo of Kavya that you have permission to publish. A 4:5 portrait fits best; other sizes are cropped gently to fill the frame.
2. Add the real photo to the project's **public** folder and name it **kavya.jpg**. In Lovable, attach the photo and ask to place it at this path. No storage service or database is needed.
3. In **src/birthday.config.ts**, change `photoSrc: ""` to `photoSrc: "/kavya.jpg"`. If you use a different filename or extension, use that exact path instead.
4. Check the preview, then publish the site yourself when you are ready. Send the hosted URL to Kavya so she can open your surprise.

The dedicated image component is **src/components/KavyaPortrait.tsx**. Its real image includes alternative text, reserved dimensions to prevent layout shifts, and high loading priority. A missing or broken image falls back to the labelled empty slot.

## Controls and accessibility
Sound starts off. Turning it on enables a quiet synthesized unlock chime after an interaction. Visual effects can be paused from the header, and reduced-motion preferences are respected automatically. Initialization is skippable, the reveal requires an explicit click, and **Replay the surprise** returns to the locked introduction.

Unlock is decorative storytelling, not security. A published site and its portrait are available to anyone with access to the hosted URL. Do not include a photo you do not want that audience to see.
