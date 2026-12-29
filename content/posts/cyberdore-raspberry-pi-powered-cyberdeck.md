---
title: Cyberdore - Raspberry Pi powered Cyberdeck
date: 2023-01-15T20:55:07Z
description: A portable Raspberry Pi cyberdeck with a layered, 3D printed case and a tiny OLED display.
tags:
  - RaspberryPi
  - Gadgets
  - Cyberdeck
  - 3DPrinting
cover: /content/images/2023/01/20211227_122320.jpg
caption: The Cyberdore in action - RPi powered Cyberdeck
featured: true
guid: 63c3ef4f17afc600015067ec
---

As a fan of cyberpunk and sci-fi I've always wanted to have a cyberdeck of my own. Finally designed and built one - I call it Cyberdore.

![I broke the small 128x128 display when installing it to the device. In a way it gives a nice cyberpunk feel to it when it's missing some of the lines :)](/content/images/2023/01/cassette.gif "I broke the small 128x128 display when installing it to the device. In a way it gives a nice cyberpunk feel to it when it's missing some of the lines :)")

## Ingredients

I wanted my cyberdeck to be portable but still run full Linux. Also wanted to have some sci-fi feel to it but keep it a bit retro. Here are components that I used:

- Raspberry Pi (I used 3 Model B+ first but ended up using Zero W for lower energy consumption)
- Battery - I used this battery shield that takes single 18650 battery [Amazon.de](https://www.amazon.de/-/en/AZDelivery-Battery-Expansion-Shield-18650/dp/B086W7326Q/)
- 3.5" LCD Display - I used [this Waveshare version](https://www.waveshare.com/wiki/3.5inch_RPi_LCD_(A))
- Rii X1 mini wireless keyboard - [this in Amazon.de](https://www.amazon.de/gp/product/B00VWVXQB6/)
- 3D printed case - see next chapter

That was the mandatory part to get functional minicomputer. I did want to have some sci-fi cyberpunk props there too, so I designed a small screen on the side to display retro cassette mimicking animation. For this I used:

- Raspberry Pi Pico
- Small 1.5" OLED display with 128x128 resolution, I used [this from Waveshare](https://www.waveshare.com/1.5inch-oled-module.htm)
- 40mm flatback magnifying glass, something like [this in Aliexpress](https://www.aliexpress.com/item/32931774604.html)
- Red LED for power indicator

I also added a wi-fi antenna as a prop. I did mean to enhance the wi-fi range with it first but eventually didn't add external wi-fi card for this purpose.

Total cost for the components depends highly where you are. Many might have Raspberry Pi already but depending on the model (and your country) getting it from the store can cost anything between 10€ to 90€ due to component shortage. I'd guess the total average cost for materials is around 100-150€.

## Cyberdeck case

I started the design based on keyboard dimensions and I was able to embed the keyboard quite well in the front with minimal noticeable gaps. I added main 3.5" and circular lens glass displays on top of the keyboard. I also wanted to have a retro feel to the case and gave it the grille and power led on top as a tribute to Commodore computers that got me started in computing in 80s (Vic 20 & C64 FTW!)

![Final cyberdeck, the Cyberdore, case](/content/images/2023/01/Model-1.png "Final cyberdeck, the Cyberdore, case")

The case is made of layers which are held together by four M2 screws that go through all the layers. The back panel has a snap fit design so it can be removed without screws when you need to have access to Raspberry Pi.

![The layers](/content/images/2023/01/Model-2.png "The layers")

![Rendering of the case. There's plenty of room to hold extra accessories or larger batteries.](/content/images/2023/01/Cyberdeck_Cybernepa_case_02_middle.png "Rendering of the case. There's plenty of room to hold extra accessories or larger batteries.")

![Here are initial internals with RPi 3 Model B+ - switched later to RPi Zero W](/content/images/2023/01/20211227_142005.jpg "Here are initial internals with RPi 3 Model B+ - switched later to RPi Zero W")

![Snap fit back panel](/content/images/2023/01/20211227_141855.jpg "Snap fit back panel")

![First boot - it works :D](/content/images/2023/01/20211227_180514.jpg "First boot - it works :D")

![Portable enough to use around the house](/content/images/2023/08/20211227_121915_edited--Medium-.jpg "Portable enough to use around the house")

## Printables

Checkout my Printables page for .stl files if you'd like to build or mod your own version: [Cyberdore - RPi powered Cyberdeck by Tommi L. | Download free STL model | Printables.com](https://www.printables.com/model/369948-cyberdore-rpi-powered-cyberdeck)
