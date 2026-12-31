# vivaldi-stay-alive

A tiny extension that keeps Vivaldi running after you close its last window, so websites that use push notifications can still reach you.

- **Stays in the background:** closing the last window no longer quits Vivaldi.
- **Opens where you want:** when you reopen Vivaldi, it switches to your rightmost pinned tab.
- **Private:** it only asks for the `background` permission. It can't read your pages, and it collects no data.

## Install

1. Download this repository (**Code → Download ZIP**) and extract it to a permanent folder.
2. Open `vivaldi://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the folder.
4. In `chrome://settings/system`, make sure **Continue running background apps when Vivaldi is closed** is on.
5. In Vivaldi's startup settings, choose to reopen the last session, so your pinned tabs come back.

## Good to know

- Your tabs are still closed with the window, so sites that need an open tab won't be able to notify you.
- Vivaldi keeps using memory while it runs in the background. To stop it completely, use **Exit** in its tray icon menu.
- On GNOME, clicking the tray icon doesn't open a window. Launch Vivaldi from the dock instead.
- Only the first window switches to the pinned tab. Other windows open normally.
- If you have pinned tabs in several workspaces, it may switch to another workspace.

## Compatibility

Tested with Vivaldi 8.3 on Linux (GNOME, Wayland). It should also work on Windows, but this hasn't been tested yet.

## License

[MIT](LICENSE)
