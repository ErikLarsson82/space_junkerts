const { iterate_bodies_by_name, box2dToScreenPosition } = require("../util/helpers")
const map_loader = require("../util/map_loader")

/** @type {GameObject} */
const gameobject_warp_drive = {
    init: (gamestate, world, json, event_handler) => {
        iterate_bodies_by_name(world, n=>n==='spawn_warp_drive', spawn_body => {
            map_loader(world, json.warp_drive, {x: spawn_body.GetPosition().x, y: spawn_body.GetPosition().y})
        })
    },
    update: (gamestate, world) => {
        
    },
    draw: (render_pass, gamestate, world, context, spritesheets) => {
        if (render_pass !== "RENDER_BOX2D") return
        iterate_bodies_by_name(world, n=>n==='warp_drive_body', body => {            
            context.save()
            const pos = box2dToScreenPosition(body.GetPosition())
            context.translate(pos.x, pos.y)
            context.drawImage(spritesheets.warp_drive, -(spritesheets.warp_drive.width / 2), -(spritesheets.warp_drive.height / 2))
            context.restore()
        })
    }
}

module.exports = gameobject_warp_drive