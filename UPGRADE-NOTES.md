# NovaOS 6.0 alpha 2: upgrade pack

One zip with everything built since the boot-screen update: the Hyprland session v2, the graphical installer, and the new 6.0 desktop.

## Apply (from the root of your NovaOS repo, for example in a Codespace)

1. Upload `novaos-6.0-alpha2.zip` to the repo folder and run `unzip -o novaos-6.0-alpha2.zip`.
   The new files land in `build/overlay/common/...` and the scripts in `upgrade/`.
2. Run `python3 upgrade/apply-all.py`. It edits the files that already exist and prints a warning for anything it cannot find. It is safe to run twice.
3. `rm -rf upgrade novaos-6.0-alpha2.zip`, then `git add -A && git commit -m "NovaOS 6.0 alpha 2" && git push`.
4. Publish a release (or run the workflow) to build ISOs.

## What is new in 6.0 alpha 1

- **New desktop** (installed desktop and gaming systems): KDE Plasma 6 on Wayland with a macOS-style top bar (the focused application's global menu, system tray, clock)
  and a Windows-style taskbar (start menu, pinned apps that become running apps, show-desktop corner). Window buttons on the right, window snapping,
  overview, blur, Magic Lamp minimize effect, NovaOS navy and cyan colors, Papirus Dark icons, Inter font, aurora wallpaper, SDDM login screen on Wayland.
  The NovaOS Hyprland session stays installed and selectable at the login screen.
- **CI screenshots of the new desktop** (alpha 2): the install-test job now logs in automatically on the installed desktop edition (CI only), takes screenshots while
  Plasma starts, then of the start menu (Meta key) and the overview (Meta+W). After a run, open the run page, scroll to Artifacts and download `install-test-desktop-logs`.
  The virtual GPU has no 3D, so judge the layout, bars, menus and colors, not the blur.
- **Graphical installer** (`nova-installer`) on the live desktop, and the **Hyprland session v2** tools (capture, clipboard history, performance mode).

## What it does not do yet (honest list)

- The live ISO still shows the Hyprland desktop: the new desktop appears after installing. Next step: a live Plasma session.
- Nothing here has been run on a screen. The Plasma layout script is the part most likely to need a small fix (every risky property is wrapped in try/catch).
- A per-application global menu only works for KDE and GTK apps that export their menu; others show an empty menu area.
