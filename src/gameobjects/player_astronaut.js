const map_loader = require('../util/map_loader')
const { iterate_bodies, box2dToScreenPosition, aim } = require('../util/helpers')
const { ANIMATION_TIMING } = require('../magic_numbers')

let damage_animation_counter = 0

/** @type {GameObject} */
const gameobject_player_astronaut = {
    init: (gamestate, world, json, event_handler) => {
        iterate_bodies(world, n=>n==='spawn', spawn_body => {
            map_loader(world, json.astronaut, {x: spawn_body.GetPosition().x, y: spawn_body.GetPosition().y})
        })

        event_handler.subscribe('PLAYER_DAMAGE', () => {
            damage_animation_counter = ANIMATION_TIMING.PLAYER_DAMAGE_ANIMATION_TIME
        })
        event_handler.subscribe('COLLECT_WARP_DRIVE', () => {
            gamestate.equipment.push('WARP_DRIVE')
        })
    },
    update: (gamestate, world, event_handler) => {
        if (damage_animation_counter > 0) {
            damage_animation_counter -= 1
        }
        if (gamestate.hull_damage <= 0) {
            gamestate.game_running_state = 'GAME_OVER_DEAD'
        }
        iterate_bodies(world, n=>n==='astronaut_body', body => {
            if (gamestate.axis_left === null) return
            body.ApplyImpulse(aim(gamestate.axis_left, 0.05), body.GetPosition())
            body.SetLinearDamping(4)
        })
        if (gamestate.button_1) {
            gamestate.space_location = "DEEP_SPACE"
            event_handler.dispatch('EXIT_NEBULA')
        }
    },
    draw: (render_pass, gamestate, world, context, spritesheets) => {
        if (render_pass !== "RENDER_BOX2D") return
        iterate_bodies(world, n=>n==='astronaut_body', body => {            
            context.save()
            const pos = box2dToScreenPosition(body.GetPosition())
            context.translate(pos.x, pos.y)
            if (damage_animation_counter > 0) context.filter = 'invert()'
            context.drawImage(spritesheets.player_ship, -(spritesheets.player_ship.width / 2), -(spritesheets.player_ship.height / 2))
            context.restore()
        })
    }
}

module.exports = gameobject_player_astronaut