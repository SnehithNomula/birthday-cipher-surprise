# Personalize PROJECT BIRTHDAY.exe

This website is a birthday surprise **from you, the sender and site owner, to your friend Kavya (she/her)**. Kavya receives and opens the surprise; she is not being asked to create her own birthday website. Keep your wording friendly and celebratory, without romantic assumptions or invented shared memories.

## Recipient and birthday message
Open **src/birthday.config.ts** and replace:
- `recipient`: already set to `Kavya`, the friend receiving your surprise.
- `message`: a friendly sample birthday wish addressed to Kavya. Replace it with your own birthday wish if you like.
- `signOff`: replace `[Your name]` with **your name as the sender**, not Kavya’s name.

Keep the surrounding quotation marks. Text is rendered safely, not as HTML. The supplied paragraph is sample copy, not a claim about the recipient.

## Add the real video for everyone
1. Use an MP4 video with H.264 video and AAC audio for broad browser support. A landscape 16:9 video fits best; other sizes are contained without cropping. Compress long videos for mobile connections.
2. Add your video to the project's **public** folder and name it **birthday.mp4**. In Lovable, you can attach your video and ask to place it at this path and connect it. No separate storage service is needed.
3. In **src/birthday.config.ts**, change `videoSrc: ""` to `videoSrc: "/birthday.mp4"`.
4. Publish the site, or click Update in the publish dialog if it is already published. Send the hosted URL to Kavya so she can open the surprise you made for her.

No video is included initially, no stock video is substituted, and there is no autoplay. The actual video uses accessible native controls, plays inline on phones, and does not fetch media until played. If a video cannot play, the site shows an explicit error and lets you preview another local file.

## Preview a video privately on your device
As the sender, after decrypting, choose **Sender: preview a video** and select the birthday video you prepared for Kavya. It stays on your device and is never uploaded. This preview is temporary: refreshing removes it, and other visitors won't see it. This is a sender setup tool, not a request for Kavya to supply her own video. To make your video part of the published surprise for Kavya, follow the steps above.

## Controls and accessibility
Sound starts off. Turning it on enables a quiet synthesized unlock chime after an interaction. Visual effects can be paused from the header, and reduced-motion preferences are respected automatically. Initialization is skippable. Unlock is decorative storytelling, not security; a published site and its video are available to anyone with access to the hosted URL. Do not include sensitive footage you do not want that audience to see.
