const { SCREEN_WIDTH, NEBULA_CLOSING_DISTANCE } = require("../magic_numbers");
const { iterate_bodies, assertNotNull, distance } = require("../util/helpers");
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
        iterate_bodies(world, n=>n==='astronaut_body', astronaut_body => {
            let found = false
            iterate_bodies(world, n=>n==='district_nebula', body => {
                if (distance(astronaut_body, body) < NEBULA_CLOSING_DISTANCE) {
                    gamestate.space_location = 'NEBULA'
                    found = true
                }
            })
            iterate_bodies(world, n=>n==='district_andromeda', body => {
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
            iterate_bodies(world, n=>n==='astronaut_body', astronaut_body => {
                iterate_bodies(world, n=>n==='district_nebula', body => {
                    context.save()
                    context.translate(1350, 200)
                    context.fillText(`Distance [${labels['NEBULA']}]: ${distance(astronaut_body, body).toFixed(2)} au`, 0, 0)
                    context.restore()        
                })
                iterate_bodies(world, n=>n==='district_andromeda', body => {
                    context.save()
                    context.translate(50, 200)
                    context.fillText(`Distance [${labels['ANDROMEDA']}]: ${distance(astronaut_body, body).toFixed(2)} au`, 0, 0)
                    context.restore()        
                })
            })
        }
    }
}

module.exports = module_nebula_detector