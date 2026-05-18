# Share FutureMed With Your Partner

The local preview URL, `http://127.0.0.1:4173/`, only works on this computer. Your partner's phone needs either a public deployment link or a same-Wi-Fi local network link.

## Fastest public feedback link

Use Netlify Drop:

1. Open `https://app.netlify.com/drop`.
2. Drag the `futuremed-share-package.zip` file into Netlify Drop, or drag the project folder after unzipping it.
3. Netlify will give you a public `https://...netlify.app` link.
4. Send that link to your partner. It will work on their phone.

## GitHub/Vercel setup

The repository is:

`https://github.com/thirteenthesaint/FutureMed`

It is already configured as a Next.js static export project, so it is suitable for Vercel. Once the updated code is pushed to the repository, Vercel can deploy it and your partner can test from a phone.

Current limitation: the connected GitHub account here is `FabVyne`, and it has read-only access to `thirteenthesaint/FutureMed`. It cannot push changes.

To let Codex push the code directly:

1. Open the GitHub repo.
2. Go to `Settings` > `Collaborators`.
3. Add `FabVyne` with write access, or reconnect Codex using the GitHub account that owns `thirteenthesaint/FutureMed`.
4. Ask Codex to push the FutureMed code again.

## Same-Wi-Fi phone test

This only works if your partner's phone is on the same Wi-Fi as this computer.

1. Start the server bound to your network:

```powershell
python -m http.server 4173 --bind 0.0.0.0
```

2. Find your computer's IPv4 address:

```powershell
ipconfig
```

3. Share this kind of link:

```text
http://YOUR-IPV4-ADDRESS:4173/
```

Example:

```text
http://192.168.1.25:4173/
```

If Windows Firewall blocks the phone, use Netlify or Vercel instead.
