const { PHYSICS_SCALE, SCREEN_WIDTH, SCREEN_HEIGHT, NEBULA_CLOSING_DISTANCE } = require("../magic_numbers")
const { iterate_bodies_by_name, box2dToScreenPosition, distance, find_body_by_id } = require("../util/helpers")

/** @type {GameObject} */
const gameobject_camera = {
    init: (gamestate, world, json, event_handler) => {
        
    },
    update: (gamestate, world) => {
        const target_id = gamestate.player_control?.id
        
        if (gamestate.space_location === 'DEEP_SPACE') {
            find_body_by_id(world, n=>n===target_id, target_body => {
                if (!target_body) return
                const pos = camera_translation_center_on(target_body.GetPosition())
                gamestate.camera.x = pos.x
                gamestate.camera.y = pos.y
            })        
        } else {
            // Inside nebula
            iterate_bodies_by_name(world, n=>n ? n.includes('district_') : false, nebula_body => {
                find_body_by_id(world, n=>n===target_id, target_body => {
                    if (!target_body) return
                    if (distance(target_body, nebula_body) < NEBULA_CLOSING_DISTANCE) {
                        const pos = camera_translation_center_on(nebula_body.GetPosition())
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