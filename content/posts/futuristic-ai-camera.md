---
title: Futuristic AI Camera
date: 2022-12-18T12:11:37Z
description: Designing and building a futuristic camera case for the Raspberry Pi Zero.
tags: []
cover: /content/images/2022/12/Camera_2021-Nov-06_09-19-37AM-000_CustomizedView16200451835_edited_pastel.jpg
caption: Futuristic AI Camera powered by Raspberry Pi Zero
guid: 639eecef84ea310001aa55e4
---

Designed and built a futuristic looking camera case for Raspberry Pi Zero. The original idea was to have a camera to monitor my 3D builds and create timelapse shots of various things.

![Raspberry Pi Zero camera in its case](/content/images/2022/12/20211130_095423-edit-20221218130350_edited_pastel.jpg)

![The final build of Futuristic AI Camera](/content/images/2022/12/20221218_124940_edited_basic_pastel.jpg "The final build of Futuristic AI Camera")

## Bill of Material

The bill of material for the components is the following:

- 3D printed case
- Raspberry Pi Zero
- [Waveshare Li-ion Battery hat](https://www.waveshare.com/li-ion-battery-hat.htm)
- [Camera Module](https://www.raspberrypi.com/products/camera-module-v2/) with cable compatible with RPi Zero
- Two push buttons, I used [these](https://www.amazon.de/-/en/RUNCCI-YUN-Momentary-Tactile-12x12x7-3mm-Surface/dp/B07WPBQXJ9/ref=sr_1_27?crid=FKHUHW8I2TQH&keywords=klingelknopf&qid=1671363469&sprefix=push+button%2Caps%2C122&sr=8-27) from Amazon.de
- [1.5" OLED](https://thepihut.com/products/1-5-oled-display-module) display or similar
- Round 8x1 mm magnets for back cover, I used [these](https://www.amazon.de/-/en/Magnets-Strong-Permanent-Whiteboard-Magnetic/dp/B0B6VXQJGP/ref=sr_1_6?crid=FKHUHW8I2TQH&keywords=magnete+rund+8x1+mm&qid=1671364450&sprefix=push+button%2Caps%2C122&sr=8-6) from Amazon.de

## 3D Printed Case

3D case modeling was done with Fusion 360 and the final design has six different components.

![3D design for camera case components](/content/images/2022/12/2022-12-18-13_16_24-Autodesk-Fusion-360--Personal---Not-for-Commercial-Use-_edited.jpg "3D design for camera case components")

I published the model's .STL files Creative Commons license and those can be downloaded from Printables.com, [here](https://www.printables.com/model/342925-futuristic-smart-camera).

## The Code

There are many good tutorials on how to use Python for taking pictures when pressing button. The possibilities on what you do with your picture files after that are endless - apply AI magic to them or just post them directly to your Telegram etc. Couple of tutorials to get you started:

- [python-picamera-setup/worksheet.md at master · raspberrypilearning/python-picamera-setup (github.com)](https://github.com/raspberrypilearning/python-picamera-setup/blob/master/worksheet.md)
- [Building a Raspberry Pi 3 prototype camera that takes a picture at the press of a button (techcoil.com)](https://www.techcoil.com/blog/building-a-raspberry-pi-3-prototype-camera-that-takes-a-picture-at-the-press-of-a-button/)
