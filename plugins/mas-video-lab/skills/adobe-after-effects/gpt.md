---
title: "After Effects frame-based ExtendScript"
description: "Add a short title to a scratch comp using ExtendScript and explicit frame timing."
category: "Motion Graphics Automation"
tags: ["after-effects", "extendscript", "render-queue", "mogrt", "gpt-codex"]
---

# Add a title for the first second

Select a scratch composition that is at least one second long. Save this as a JSX file and run it through **File > Scripts > Run Script File**. The title is placed on a new text layer.

~~~javascript
(function () {
    var comp = app.project && app.project.activeItem;
    if (!(comp instanceof CompItem) || comp.duration < 1) {
        throw new Error("Select a composition at least one second long.");
    }

    var frameCount = Math.floor(1 / comp.frameDuration);
    app.beginUndoGroup("Add title");
    try {
        var layer = comp.layers.addText("Field Notes");
        layer.name = "Opening title";
        layer.startTime = 0;
        layer.inPoint = 0;
        layer.outPoint = frameCount * comp.frameDuration;
    } finally {
        app.endUndoGroup();
    }
}());
~~~

Check an interior frame and the first frame at the out point. The out point is exclusive. At fractional rates this example rounds down to a complete frame. Use the same rounding rule when matching a cut list. [Layer scripting reference](https://ae-scripting.docsforadobe.dev/layer/layer/)

For headless rendering, prefer `aerender` against a saved project and known comp name. If the job relies on studio templates, verify they exist on the render worker before running a long sequence. [Adobe automated rendering](https://helpx.adobe.com/after-effects/using/automated-rendering-network-rendering.html)
