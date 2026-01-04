function buttonPress () {
    if (buttonState == 1) {
        buttonState = 2
    } else {
        buttonState = 1
    }
    if (buttonState == 1) {
        turnOnRed()
    } else if (buttonState == 2) {
        turnOnYellow()
    }
}
function turnOnRed () {
    pins.digitalWritePin(DigitalPin.P2, 0)
    pins.digitalWritePin(DigitalPin.P1, 1)
    basic.showLeds(`
        . # # . .
        . # . # .
        . # # . .
        . # . # .
        . # . # .
        `)
}
function turnOnYellow () {
    pins.digitalWritePin(DigitalPin.P1, 0)
    pins.digitalWritePin(DigitalPin.P2, 1)
    basic.showLeds(`
        # . . . #
        # # . # #
        . # # # .
        . . # . .
        . . # . .
        `)
}
let buttonState = 0
buttonState = 0
pins.digitalWritePin(DigitalPin.P7, 0)
pins.digitalWritePin(DigitalPin.P8, 0)
basic.forever(function () {
    if (input.buttonIsPressed(Button.A) || input.logoIsPressed()) {
        buttonPress()
    }
})
