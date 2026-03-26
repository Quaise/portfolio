@echo off
echo Running git commands... > git_log.txt
git init >> git_log.txt 2>&1
git add . >> git_log.txt 2>&1
git commit -m "Update portfolio with real photo and latest links" >> git_log.txt 2>&1
git branch -M main >> git_log.txt 2>&1
git remote add origin https://github.com/Quaise/portfolio.git >> git_log.txt 2>&1
git remote set-url origin https://github.com/Quaise/portfolio.git >> git_log.txt 2>&1
git push -u origin main >> git_log.txt 2>&1
echo Done. >> git_log.txt
