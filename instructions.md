# Ashigaru Desktop

> **This is an unofficial build.** The Ashigaru Desktop installed here is the one published by the individual GitHub account [linkinparkrulz](https://github.com/linkinparkrulz/ashigaru-desktop). It is not made or distributed by the Ashigaru project ([ashigaru.rs](https://ashigaru.rs)), which publishes Ashigaru Terminal and Ashigaru Mobile.
>
> **What is checked:** before installing it, the package confirms that the release is signed by that account's release-signing key (PayNym `+linkinparkrulz`, notification address `1K8CDoBYWBuaeAhejLAk5hiACAgbbPnDCJ`), and that the downloaded app matches the release's signed checksums. **What is not:** that the app was built from its published source code, or that anyone other than that maintainer has reviewed it. The signature shows only that the release came from the holder of that key. Keep only funds in it that you are comfortable trusting to that maintainer's build.

## Documentation

- [Ashigaru Desktop README](https://github.com/linkinparkrulz/ashigaru-desktop/blob/main/README.md) — features, release verification, and upstream usage notes.

## What you get on StartOS

- An **Ashigaru Desktop** interface that streams the full Ashigaru application to your browser, so Whirlpool can keep mixing while your own computer is off.
- Your wallets, settings and Tor state on a single backed-up volume.
- Ashigaru's own built-in Tor, exactly as on a desktop install.
- File upload and download from the desktop sidebar, for moving wallet exports and labels on and off the server.

## Getting set up

1. After install, StartOS posts a critical task **Set your desktop password**. Run it and save the generated `ashigaru` username and password in a password manager.
2. Start the service and open the **Ashigaru Desktop** interface. Sign in with the username and password from step 1 when your browser asks.
3. Ashigaru's welcome tour appears. Walk through it, then create or restore a wallet with **New / Restore**. If you make a wallet from a new seed, Ashigaru automatically creates a PayNym when it can reach paynym.rs over Tor. The PayNym's name, picture and payment code are public even before you claim it. Restoring a wallet does not create a PayNym.
4. When Ashigaru asks you to choose a server, select a verified Dojo from Dojo Bay or choose **Private Electrum Server**. If you use your own Electrum server (electrs or Fulcrum), enter its Tor (`.onion`) address from that service's interfaces page in StartOS.

## Using Ashigaru Desktop

### Ashigaru Desktop interface

The desktop follows your browser tab's size. If Ashigaru is cut off after resizing, enlarge the browser window: Ashigaru has a minimum window size. If text looks too small on a high-resolution screen, pick a larger scaling in the Selkies sidebar on the left.

Closing the browser tab does not stop Ashigaru or interrupt mixing. After a service restart, Ashigaru can reopen wallets that were left open if **Load recent wallets** is on. Unlock protected wallets when prompted to resume mixing. If you quit Ashigaru from its own menu, it starts again after a couple of seconds.

### Links

Ashigaru can't open a website in your browser from the server. When you click a block explorer or exposure link, the link is copied to your clipboard and shown in a small window: paste it into a new browser tab. If your browser asks whether the page may read or change the clipboard, allow it.

### Actions

- **Set Desktop Password** — generates a new random password for the desktop sign-in and shows it. Run it if you lose the password or want to change it. The desktop restarts; sign in with the new password.

### Updates

Ashigaru's in-app updater is switched off on StartOS. New versions arrive as StartOS service updates.

## Limitations

- **The backup contains your wallet.** Keep your seed phrase and passphrase backed up separately as well.
