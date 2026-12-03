# AI Study Assistant v0.2
Local development prototype; no authentication or public deployment protection. Do not expose the backend publicly.

## Windows setup
Install Python, Node.js LTS and Git. Extract the ZIP into your repository root (server and web should be directly inside it). Stop existing servers with Ctrl+C first. Preserve your existing .git folder.

Open PowerShell in the repository root:
```powershell
cd server
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
notepad .env
```
If you already have a .env, skip Copy-Item. Revoke any previously shared API key and enter a new key in .env. API billing is separate from ChatGPT. Save and close Notepad.
```powershell
.\.venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000
```
Leave this window open. Open another PowerShell in the repository root:
```powershell
cd web
npm.cmd install
npm.cmd run dev
```
Open the URL printed by Vite. Click Test AI connection (makes a real billable API request). Paste notes, summarise and generate a quiz. Errors are shown rather than fake results. Restart backend after changing .env.

## GitHub
From repository root, check `git status --short` and `git ls-files server/.env` before committing. If .env is tracked, run `git rm --cached server/.env`. Revoke any key ever committed; ignoring a file does not erase history. Never upload .env, .venv, node_modules or app.db manually. Then git add ., git status, git commit -m "Fix AI integration", git push. If the repository is not cloned yet, clone it first and copy the extracted files into it.
