---
title: "Read Live set tempo from Max"
description: "Use the documented Live Object Model to read tempo after a Max for Live device initializes."
category: "Live Performance & Electronic Music Production"
tags: ["ableton-live", "midi-remote-scripts", "liveapi", "max-for-live", "gpt-codex", "python-audio-dev"]
---

# Read tempo in a Max for Live device

Add a `live.thisdevice` object and connect its left outlet through `deferlow` to a Max `js` object containing this code. Connect the script's outlet to `print tempo` or a number display. Drop the device into a scratch set and compare the first printed value with Live's transport tempo.

~~~javascript
function bang() {
    var song = new LiveAPI(null, "live_set");
    if (!song.id) {
        post("Live set is unavailable.\n");
        return;
    }
    outlet(0, song.get("tempo"));
}
~~~

Bang the input again after changing the set tempo to verify a fresh read. For continuous observation, use `live.observer` and queue any follow-up writes outside notification callbacks. Resolve paths again when the device moves to another track or the set structure changes. [LiveAPI reference](https://docs.cycling74.com/apiref/js/liveapi/)
