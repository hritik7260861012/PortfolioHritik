YOUR FILES GO HERE
==================

1) Resume (required to use your own PDF)
   File name: resume.pdf
   (or cv.pdf)
   Full path: D:\projects\portfolioHritik\assets\resume.pdf

2) Photo for the logo / favicon (optional)
   File name: profile.jpg  (or .jpeg / .png / .webp)
   Full path: D:\projects\portfolioHritik\assets\profile.jpg

   Tips:
   - A square photo works best. A clear face-and-shoulders crop is ideal.
   - At least 512 x 512 pixels; 1024 x 1024 or larger is better.
   - The image is automatically cropped to a square, so keep the face centered.

After adding the files, run:

   npm run media

This will:
   - copy your resume to public/resume/Hritik-Singh-Resume.pdf (used by the
     Download Resume button and the /resume page)
   - rebuild the navbar mark, favicon, app icons and social share image
     from your photo

If you later change the files, just run `npm run media` again.
