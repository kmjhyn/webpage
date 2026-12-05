# initial build
npm install  
npm run build  
mv build docs #make docs folder  
git init  
echo "node_modules" >> .gitignore  
echo "dist">> .gitignore  
echo "build">> .gitignore  
git add .  
git commit -m "Initial commit"  

//below three lines from git (after making blank repo, last section that says "or push an existing repository from the command line")  
git remote add origin git@github.com:kmjhyn/webpage.git 
git branch -M main  
git push -u origin main  

//then go back to github, repo>settings>pages>sources: deploy from a branch / branch:main / folder:/docs  


# making edits
npm install   # once after pulling, if package.json changed
npm run dev
-> shows a localhost and/or network url

Where to edit: search the code for `EDIT HERE`.
- Settings (email, links, Last updated, GoatCounter): src/siteConfig.ts
- CV: replace public/JiHyun_Kim_CV.pdf (keep the same filename)
- Log content changes in CHANGELOG.md

# before commit & pushing
make edits on vs code  
terminal >>  

npm run build  
rm -rf docs  
mv build docs 
git add .
git commit -m "commit message"
git push

#changing the docs to the newly edited ones  

VS source control, commit all chagnes and push  