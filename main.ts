function checkFlag () {
    if (remainingA == 0 && active == 0) {
        active = -1
        basic.showString("B wins")
    } else if (remainingB == 0 && active == 1) {
        active = -1
        basic.showString("A wins")
    }
}
// Button A: player A finishes turn -> start B's clock
input.onButtonPressed(Button.A, function () {
    // If we haven't started yet, start with A moving (so pressing B would be "more chess-like",
    // but per request, A/B simply switch)
    if (active == -1) {
        active = 0
        lastTick = input.runningTime()
        return
    }
    updateElapsed()
    if (active != -1) {
        active = 1
        lastTick = input.runningTime()
    }
})
function displayActiveTimePreview () {
    // Preview time if we were to update right now (so the display feels live)
    now2 = input.runningTime()
    if (active == 0) {
        preview = Math.max(0, remainingA - (now2 - lastTick))
    } else if (active == 1) {
        preview = Math.max(0, remainingB - (now2 - lastTick))
    } else {
        // paused: show A's time by default
        preview = remainingA
    }
    // show seconds remaining
    basic.showNumber(Math.idiv(preview, 1000))
}
// Reset both clocks to the initial time and pause
input.onButtonPressed(Button.AB, function () {
    remainingA = INITIAL_TIME
    remainingB = INITIAL_TIME
    active = -1
    lastTick = input.runningTime()
    basic.showString("RST")
})
// Button B: player B finishes turn -> start A's clock
input.onButtonPressed(Button.B, function () {
    if (active == -1) {
        active = 1
        lastTick = input.runningTime()
        return
    }
    updateElapsed()
    if (active != -1) {
        active = 0
        lastTick = input.runningTime()
    }
})
function updateElapsed () {
    now = input.runningTime()
    delta = now - lastTick
    if (active == 0) {
        remainingA = Math.max(0, remainingA - delta)
    } else if (active == 1) {
        remainingB = Math.max(0, remainingB - delta)
    }
    lastTick = now
}
let delta = 0
let now = 0
let preview = 0
let now2 = 0
let lastTick = 0
let active = 0
let remainingB = 0
let remainingA = 0
let INITIAL_TIME = 0
// 5 minutes in ms
INITIAL_TIME = 5 * 60 * 1000
remainingA = INITIAL_TIME
remainingB = INITIAL_TIME
// active: -1 = paused/not started, 0 = A's clock running, 1 = B's clock running
active = -1
lastTick = input.runningTime()
// Main loop: keep time and show the active player's remaining seconds
basic.forever(function () {
    if (active == 0 || active == 1) {
        updateElapsed()
        checkFlag()
    }
    displayActiveTimePreview()
    // small delay to avoid flicker
    basic.pause(100)
})
