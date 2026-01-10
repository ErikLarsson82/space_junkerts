const { PHYSICS_SCALE, SCREEN_WIDTH, SCREEN_HEIGHT, NEBULA_CLOSING_DISTANCE } = require("../magic_numbers")
const { iterate_bodies, box2dToScreenPosition, distance } = require("../util/helpers")

/** @type {GameObject} */
const gameobject_camera = {
    init: (gamestate, world, json, event_handler) => {
        
    },
    update: (gamestate, world) => {
        if (gamestate.space_location === 'DEEP_SPACE') {
            iterate_bodies(world, n=>n==='astronaut_body', body => {
                const pos = camera_translation_center_on(body.GetPosition())
                gamestate.camera.x = pos.x
                gamestate.camera.y = pos.y
            })        
        } else {
            // Inside nebula
            iterate_bodies(world, n=>n ? n.includes('district_') : false, body => {
                iterate_bodies(world, n=>n==='astronaut_body', astronaut_body => {
                    if (distance(astronaut_body, body) < NEBULA_CLOSING_DISTANCE) {
                        const pos = camera_translation_center_on(body.GetPosition())
                        gamestate.camera.x = pos.x
                        gamestate.camera.y = pos.y
                    }
                })
            })
        }
    },
    draw: (gamestate, world, context, spritesheets) => {
        
    }
}

/**
 * Calculates translation necesdsary for player being centered on screen
 * @param {Vec2} pos 
 * @returns 
 */
function camera_translation_center_on(pos) {
    const screen_pos = box2dToScreenPosition(pos)
    return {
        x: screen_pos.x - (SCREEN_WIDTH / 2),
        y: screen_pos.y - (SCREEN_HEIGHT / 2),
    }
}

module.exports = gameobject_camera