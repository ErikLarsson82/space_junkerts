const map_loader = require('../util/map_loader')
const { iterate_bodies, box2dToScreenPosition, aim } = require('../util/helpers')

/** @type {GameObject} */
const gameobject_player_astronaut = {
    init: (gamestate, world, json, event_handler) => {
        iterate_bodies(world, n=>n==='spawn', spawn_body => {
            map_loader(world, json.astronaut, {x: spawn_body.GetPosition().x, y: spawn_body.GetPosition().y})
        })
    },
    update: (gamestate, world, event_handler) => {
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
            context.drawImage(spritesheets.player_ship, -(spritesheets.player_ship.width / 2), -(spritesheets.player_ship.height / 2))
            context.restore()
        })
    }
}

module.exports = gameobject_player_astronaut