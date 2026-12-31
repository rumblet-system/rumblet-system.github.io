---
title: Overview
hide_table_of_contents: true
---

```mermaid
flowchart LR
  studio["Rumblet Studio"]
  console["Game console"]

  subgraph dock["Rumblet Dock"]
    direction TB
    adc["ADC"]
    dockRadio["Radio module"]
    adc -->|"Digital data"| dockRadio
  end

  subgraph puck["Rumblet Puck"]
    direction TB
    puckRadio["Radio module"]
    driver["Haptic driver"]
    lra["LRA"]
    puckRadio --> driver
    driver --> lra
  end

  split@{shape: f-circ}

  subgraph optional["Optional"]
    puck2["Rumblet Puck"]
    puck3["Rumblet Puck"]
    puck4["Rumblet Puck"]
  end

  studio <-->|"USB-C (optional)<br/>Firmware, presets"| dock
  console -->|"Analog audio<br/>(RCA or 3.5 mm)"| dock
  dock -.-|"Wireless"| split
  split -.-> puck
  split -.-> optional

  linkStyle 3 stroke:#e67e22,stroke-width:2px,stroke-dasharray:12 6
  linkStyle 5,6,7 stroke:#3b82f6,stroke-width:2px,stroke-dasharray:3 5
  style split fill:#3b82f6,stroke:#3b82f6
```

| Line | Meaning |
| --- | --- |
| Solid | Fixed connection |
| Orange, long dashes | USB-C connection to a PC, not always needed during operation |
| Blue, dotted | One-way wireless link from the Dock to each Puck |

## How it works

1. The console supplies analog audio to the Dock over RCA or a 3.5 mm jack.
2. The ADC in the Dock converts the audio to digital data.
3. The Dock's radio module transmits the data to every Puck at the same time.
4. Each Puck's radio module receives the data and passes it to a haptic driver.
5. The haptic driver drives an LRA (linear resonant actuator), which produces rumble and other haptic effects.

Rumblet Studio runs on a PC and connects to the Dock over USB-C. Use it to update firmware and to tune presets for consoles or games.

## Controls and indicators

| Device | Part | Purpose |
| --- | --- | --- |
| Puck | Button | Turns the Puck on and off |
| Puck | RGB LED | Shows pairing and battery status |
| Dock | RGB LED | Shows Dock status |

The Puck's LED shows its power level by color:

| Color | Power level |
| --- | --- |
| Green | Good |
| Yellow | Warning |
| Red | Low |
