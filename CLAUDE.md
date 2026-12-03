# To-do app

Commands:
- Run tests: npm test
- Start the app: npm start

Architecture and tech stack:
- The architecture, tech stack, API and design rules are in @ARCHITECTURE.md. Read it before planning any change.
- Follow its design rules. Do not add frameworks or npm packages unless I approve them in your plan.
- If a change adds or changes an endpoint, the stack or a decision, update ARCHITECTURE.md in the same pull request.

How we work:
1. Never commit to main. Create a branch named feature/<issue-number>-<short-name>.
2. Read the GitHub issue first with: gh issue view <number>
3. Explain your plan before changing code.
4. Add or update a test in test/ for every change.
5. Run npm test and make sure it passes before you finish.
6. Open a pull request with gh pr create. Put "Closes #<issue-number>" in the description.
