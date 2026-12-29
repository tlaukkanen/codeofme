---
title: Cyberdore 2064 - RPi0 based cyberdeck to handle netrunning tasks on the couch
date: 2024-07-18T09:26:41Z
description: Retro futuristic cyberdeck with multifunctional rotary wheel.
tags:
  - Cyberdeck
  - RaspberryPi
  - 3DPrinting
cover: /content/images/2024/07/Cyberdore-2064---Cyberdeck-Feature-Image.jpg
featured: true
guid: 65854bd40b18b200018aa447
shortTitle: Cyberdore 2064
lead: A Raspberry Pi Zero–powered cyberdeck for netrunning from the couch, complete with a multifunctional rotary wheel.
---

I'm a fan of cyberpunk genre so one of the interests is to craft my own cyberdecks every now and then to help me jack into the net with a proper device.

You don't end up endless social media scrolling with these device - although it does have a handy scroll wheel on the side to navigate your Mastodon feed 🤓

{{< gallery >}}

![Cyberdeck part 3](/content/images/2024/07/Cyberdore-2064---Cyberdeck-part-3.jpg)

![Cyberdeck running C64 emulator](/content/images/2024/07/Cyberdore-2064---Cyberdeck-running-C64-emulator.jpg)

![Cyberdeck running C64 game Neuromancer 2](/content/images/2024/07/Cyberdore-2064---Cyberdeck-running-C64-game-Neuromancer-2.jpg)

![Cyberdeck running Neuromancer game](/content/images/2024/07/Cyberdore-2064---Cyberdeck-running-Neuromancer-game.jpg)

![Cyberdeck with C64 Vice emulator](/content/images/2024/07/Cyberdore-2064---Cyberdeck-with-C64-Vice-emulator.jpg)

![Cyberdeck running Mastodon client](/content/images/2024/07/Cyberdore-2064---Cyberdeck-runnint-Mastodon-client.jpg)

{{< /gallery >}}

*Cyberdeck photos*

Here are some background and inspiration if you want to build your own.

> 💡 Checkout my earlier cyberdeck too, the original Cyberdore:\
> [https://www.codeof.me/cyberdore-raspberry-pi-powered-cyberdeck/](/cyberdore-raspberry-pi-powered-cyberdeck/)

### Ingredients

The deck is constructed of the following parts:

- 3D printed case (design by me 😊) - check it from Printables: Cyberdore 2064
- Small keyboard, Rii 518BT Bluetooth keyboard - [Aliexpress](https://www.aliexpress.com/item/1005004467913924.html)
- Raspberry Pi Zero
- Raspberry Pi Pico to handle both scroll wheel and cassette animation on small OLED display - connected to Zero with USB cable
- 3.5" LCD Display - Update: I think it's this one: [Aliexpress](https://www.aliexpress.com/item/1005012205345051.html) - the previously mentioned Waveshare version didn't fit well.
- SSD1306 OLED I2C 128X64 as small display
- KY-040 rotary encoder for the wheel
- Battery - I used this battery shield that takes single 18650 battery - [Amazon.de](https://www.amazon.de/-/en/AZDelivery-Battery-Expansion-Shield-18650/dp/B086W7326Q/)
- A couple of small on/off switches and one 5 pin connector that now is only a prop, but the idea is to extend it to be a proper USB compatible port.
- Some parts are glued like the "Cyberdore 2064" panel but mostly fitted together using M2 screws

{{< gallery >}}

![Cyberdeck back plate](/content/images/2024/07/Cyberdore-2064---Cyberdeck-back-plate.jpg)

![Cyberdeck from back](/content/images/2024/07/Cyberdore-2064---Cyberdeck-from-back.jpg)

![Cyberdeck internals](/content/images/2024/07/Cyberdore-2064---Cyberdeck-internals.jpg)

![Cyberdeck multipurpose wheel](/content/images/2024/07/Cyberdore-2064---Cyberdeck-multipurpose-wheel.jpg)

{{< /gallery >}}

*Cyberdeck from the back. Casing shows the Raspberry Pi Zero and Pico. 18650 battery shield on top. Rotary encoder on the left.*

### Rotary wheel

I'm using the same mechanism for the wheel as in my [Pikku Dial](/pikku-dial-multi-mode-dial-controller/) USB wheel controller. I just created a custom micro-USB to micro-USB mini cable, so I was able to hook it up to Raspberry Pi Zero. Similar cable that I created for the [Gamedore 2064](/handheld-from-80s-that-we-never-had-gamedore-2064/) handheld game console.

### 3D Printed Case

I designed the case with Autodesk Fusion. I wanted to have a deck with a handle so that you can carry it around easily. I also added a place for the small display where to display a cassette animation to give a proper retro futuristic feel to the device.

The keyboard is fitted tightly within the case.

You can download the .stl files from my Printables page: [https://www.printables.com/model/945411-cyberdore-2064-cyberdeck](https://www.printables.com/model/945411-cyberdore-2064-cyberdeck)

![Exploded view of Cyberdeck's 3d printed case parts](/content/images/2024/07/Cyberdore-2064---Cyberdeck---3d-printed-parts.jpg "3D printed case - back cover is not shown here")

### Send Feedback

I'm happy to receive feedback about the device through Mastodon. Link to my account:

[Tommi Laukkanen (@tlaukkanen@fosstodon.org)](https://fosstodon.org/@tlaukkanen/111110496450254240)
