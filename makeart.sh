set -e
mkdir -p textures
ln -sf generated_images/exec-4ed18cbf-0710-40d1-8a09-268991bff715.png ix0.png
ln -sf generated_images/exec-77fda1cf-9799-4629-b67c-d8dbfb9b399a.png ix90.png
for p in ix*.png; do if [ ! -f "textures/$p.webp" ]; then convert "$p" -quality 91 "textures/$p.webp";fi;done
du -sh textures
