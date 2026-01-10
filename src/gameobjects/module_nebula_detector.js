const { SCREEN_WIDTH, NEBULA_CLOSING_DISTANCE } = require("../magic_numbers");
const { iterate_bodies, assertNotNull } = require("../util/helpers");
const map_loader = require("../util/map_loader");

/** @type {Record<SpaceLocation, string>} */
const labels = {
    DEEP_SPACE: 'Deep Space',
    NEBULA: 'Nebula System',
    ANDROMEDA: 'Andromeda System',
}

/** @type {JsonAssets | null} */
let json_pointer = null

/** @type {GameObject} */
const module_nebula_detector = {
    init: (gamestate, world, json) => {
        json_pointer = json
    },
    update: (gamestate, world) => {
        iterate_bodies(world, 'astronaut_body', astronaut_body => {
            let found = false
            iterate_bodies(world, 'district_nebula', body => {
                if (distance(astronaut_body, body) < NEBULA_CLOSING_DISTANCE) {
                    gamestate.space_location = 'NEBULA'
                    found = true
                }
            })
            iterate_bodies(world, 'district_andromeda', body => {
                if (distance(astronaut_body, body) < NEBULA_CLOSING_DISTANCE) {
                    gamestate.space_location = 'ANDROMEDA'
                    found = true
                }
            })
            if (!found) {
                gamestate.space_location = "DEEP_SPACE"
            }
        })
    },
    draw: (render_pass, gamestate, world, context, spritesheets) => {
        if (render_pass !== "RENDER_UI") return
        context.fillStyle = 'white'
        context.save()
        context.translate(SCREEN_WIDTH / 2, 100)
        context.textAlign = "center";
        context.font = "48px sans-serif";
        context.fillText(labels[gamestate.space_location], 0, 0)
        context.restore()
        
        if (gamestate.space_location === 'DEEP_SPACE') {
            context.font = "32px sans-serif";
            iterate_bodies(world, 'astronaut_body', astronaut_body => {
                iterate_bodies(world, 'district_nebula', body => {
                    context.save()
                    context.translate(1350, 200)
                    context.fillText(`Distance [${labels['NEBULA']}]: ${distance(astronaut_body, body).toFixed(2)} au`, 0, 0)
                    context.restore()        
                })
                iterate_bodies(world, 'district_andromeda', body => {
                    context.save()
                    context.translate(50, 200)
                    context.fillText(`Distance [${labels['ANDROMEDA']}]: ${distance(astronaut_body, body).toFixed(2)} au`, 0, 0)
                    context.restore()        
                })
            })
        }
    }
}

/**
 * 
 * @param {erlBodyWrapper} bodyA 
 * @param {erlBodyWrapper} bodyB 
 * @returns 
 */
function distance(bodyA, bodyB) {
    let posA = bodyA.GetPosition()
    let posB = bodyB.GetPosition()

    let dx = posB.x - posA.x
    let dy = posB.y - posA.y
    let distance = Math.sqrt(dx * dx + dy * dy)

    return distance
}


module.exports = module_nebula_detector