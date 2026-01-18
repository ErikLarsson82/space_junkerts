const { ASTRONAUT_BODY_ID } = require("../magic_numbers")
const { find_body_by_id, iterate_bodies_by_name, distance, box2dToScreenPosition } = require("../util/helpers")

/** @type {Record<TerminalOption, string>} */
const labels = {
    BOARD_SHIP: "Board ship",
    ACCESS_SHIP_TERMINAL: "Access Ship Terminal",
    ENGINE_STATUS: "Check engine status and fuel",
}

/** @type {GameObject} */
const gameobject_terminal = {
    init: (gamestate, world, json, event_handler) => {
        
    },
    update: (gamestate, world) => {
        if (gamestate.terminal !== null && gamestate.player_control?.type === "TERMINAL") {
            if (gamestate.button_2 && gamestate.button_2_token) {
                gamestate.button_2_token = false
                gamestate.terminal.terminal_option_index = (gamestate.terminal.terminal_option_index + 1) % gamestate.terminal.terminal_options.length
            }
            if (gamestate.button_1 && gamestate.button_1_token) {
                gamestate.button_1_token = false

                switch (gamestate.terminal.terminal_options[gamestate.terminal.terminal_option_index]) {
                    case "BOARD_SHIP":  
                        find_body_by_id(world, n=>n===ASTRONAUT_BODY_ID, astronaut_body => {
                            if (!astronaut_body) return
                            iterate_bodies_by_name(world, n=>n==='ship', ship_body => {
                                if (distance(astronaut_body, ship_body) < 3) {
                                    gamestate.player_control = {
                                        type: "BOX_2D_CONTROL",
                                        id: ship_body.id,
                                    }
                                    gamestate.terminal = null
                                    astronaut_body.remove = true
                                }
                            })
                        })
                        break;
                    case "ACCESS_SHIP_TERMINAL":
                        // console.log(gamestate.player_control?.id)
                        find_body_by_id(world, n=>n==='ship_0', target_body => {
                            if (target_body === null) throw new Error('Missing body should not be able to happen here')

                            // Check ship terminal
                            // TODO move this
                            gamestate.terminal = {
                                pos: box2dToScreenPosition(target_body.GetPosition()),
                                terminal_option_index: 0,
                                terminal_options: ["ENGINE_STATUS"],
                            }
                            gamestate.player_control = {
                                type: "TERMINAL",
                                id: "temp_id_2", // TODO add
                            }
                        })
                        break;
                    case "ENGINE_STATUS":
                        gamestate.terminal = null
                        gamestate.player_control = {
                            type: "BOX_2D_CONTROL",
                            id: ASTRONAUT_BODY_ID,
                        }
                        break;
                    default:
                        throw new Error('Unhandled terminal option')
                        break;

                }
            }
        }
    },
    draw: (render_pass, gamestate, world, context, spritesheets) => {
        if (render_pass !== "RENDER_BOX2D") return
        if (gamestate.terminal !== null) {
            context.save()
            context.translate(gamestate.terminal.pos.x, gamestate.terminal.pos.y)

            context.fillStyle = 'white'
            for (let option in gamestate.terminal.terminal_options) {
                //console.log(option, typeof option, gamestate.terminal.terminal_options[option], Number(option), gamestate.terminal.terminal_option_index)
                const selection = Number(option) === gamestate.terminal.terminal_option_index ? "-> " : "   "
                context.fillText(selection + labels[gamestate.terminal.terminal_options[option]], 0, 20 * Number(option))
            }
            context.restore()
        }
    }
}

module.exports = gameobject_terminal