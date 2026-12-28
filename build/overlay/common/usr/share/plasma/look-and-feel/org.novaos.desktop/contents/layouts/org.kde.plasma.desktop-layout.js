// NovaOS 6.0 layout: a macOS-style top bar (global menu, tray, clock) and a Windows-style taskbar (start menu, pinned and running apps).
// Property settings that may not exist in every Plasma 6 release are wrapped in try/catch so the rest of the layout still loads.

var wallpaper = "file:///usr/share/backgrounds/nova/nova-aurora.jpg";
var desktopList = desktopsForActivity(currentActivity());
for (var i = 0; i < desktopList.length; i++) {
    desktopList[i].wallpaperPlugin = "org.kde.image";
    desktopList[i].currentConfigGroup = ["Wallpaper", "org.kde.image", "General"];
    desktopList[i].writeConfig("Image", wallpaper);
}

// ---- top bar: the focused application's menu on the left, status and clock on the right
var topBar = new Panel;
topBar.location = "top";
topBar.height = Math.round(gridUnit * 1.9);
topBar.hiding = "none";
try { topBar.floating = false; } catch (e) {}
try { topBar.opacity = "translucent"; } catch (e) {}
topBar.addWidget("org.kde.plasma.appmenu");
topBar.addWidget("org.kde.plasma.panelspacer");
topBar.addWidget("org.kde.plasma.systemtray");
var clock = topBar.addWidget("org.kde.plasma.digitalclock");
clock.currentConfigGroup = ["Appearance"];
clock.writeConfig("showDate", true);
clock.writeConfig("dateFormat", "shortDate");
clock.writeConfig("dateDisplayFormat", "BesideTime");
clock.writeConfig("use24hFormat", 2);

// ---- taskbar: start menu, pinned apps that turn into running apps, show-desktop corner
var taskbar = new Panel;
taskbar.location = "bottom";
taskbar.height = Math.round(gridUnit * 3);
taskbar.hiding = "none";
try { taskbar.alignment = "center"; } catch (e) {}
try { taskbar.lengthMode = "fit"; } catch (e) {}
try { taskbar.floating = true; } catch (e) {}
try { taskbar.opacity = "translucent"; } catch (e) {}
var start = taskbar.addWidget("org.kde.plasma.kickoff");
start.currentConfigGroup = ["General"];
start.writeConfig("icon", "novaos");
var tasks = taskbar.addWidget("org.kde.plasma.icontasks");
tasks.currentConfigGroup = ["General"];
tasks.writeConfig("launchers", "applications:org.kde.dolphin.desktop,applications:firefox.desktop,applications:org.kde.konsole.desktop,applications:nova-settings.desktop,applications:org.kde.discover.desktop");
taskbar.addWidget("org.kde.plasma.showdesktop");
