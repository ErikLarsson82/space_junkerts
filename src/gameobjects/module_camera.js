const { PHYSICS_SCALE, SCREEN_WIDTH, SCREEN_HEIGHT } = require("../magic_numbers")
const { iterate_bodies, box2dToScreenPosition } = require("../util/helpers")

/** @type {GameObject} */
const gameobject_camera = {
    init: (gamestate, world, json, event_handler) => {
        
    },
    update: (gamestate, world) => {
        if (gamestate.space_location !== 'DEEP_SPACE') return
        iterate_bodies(world, 'astronaut_body', body => {
            const pos = camera_translation(body.GetPosition())
            gamestate.camera.x = pos.x
            gamestate.camera.y = pos.y
        })        
    },
    draw: (gamestate, world, context, spritesheets) => {
        
    }
}

/**
 * Calculates translation necesdsary for player being centered on screen
 * @param {Vec2} pos 
 * @returns 
 */
function camera_translation(pos) {
    const screen_pos = box2dToScreenPosition(pos)
    return {
        x: screen_pos.x - (SCREEN_WIDTH / 2),
        y: screen_pos.y - (SCREEN_HEIGHT / 2),
    }
}

module.exports = gameobject_camera